/**
 * Scan Command - Main scanning functionality with beautiful UI
 */

import { glob } from 'glob';
import { readFile } from 'fs/promises';
import { resolve, extname } from 'path';
import chalk from 'chalk';
import ora from 'ora';
import boxen from 'boxen';
import { table } from 'table';
import open from 'open';

import { CSSParser } from '../parsers/css.js';
import { JavaScriptParser } from '../parsers/javascript.js';
import { HTMLParser } from '../parsers/html.js';
import { baselineEngine } from '../core/baseline.js';
import { loadConfig } from '../utils/config.js';
import { generateHTMLReport } from '../utils/reporters.js';

import type { 
  ScanResult, 
  ProjectScanResult, 
  BaselineConfig, 
  CLIOptions,
  FeatureUsage,
  ProjectStats 
} from '../types.js';

export class ScanCommand {
  private parsers = {
    css: new CSSParser(),
    javascript: new JavaScriptParser(),
    html: new HTMLParser()
  };

  async execute(files: string[], options: CLIOptions): Promise<void> {
    const startTime = Date.now();
    let spinner = ora('🔍 Initializing scan...').start();

    try {
      // Load configuration
      const config = await loadConfig(options.config);
      spinner.succeed('Configuration loaded');

      // Resolve file patterns
      spinner = ora('📁 Resolving file patterns...').start();
      const resolvedFiles = await this.resolveFiles(files, config);
      
      if (resolvedFiles.length === 0) {
        spinner.warn('No files found to scan');
        return;
      }

      spinner.succeed(`Found ${resolvedFiles.length} files to scan`);

      // Scan files
      const results = await this.scanFiles(resolvedFiles, config, options);
      const totalDuration = Date.now() - startTime;

      // Generate project results
      const projectResult: ProjectScanResult = {
        projectRoot: process.cwd(),
        files: results,
        stats: this.calculateStats(results),
        config,
        totalDuration,
        timestamp: new Date(),
      };

      // Display results
      await this.displayResults(projectResult, options);

      // Generate reports if requested
      if (options.output || options.format !== 'console') {
        await this.generateReports(projectResult, options);
      }

      // Open HTML report if requested
      if (options.open && options.format === 'html') {
        await this.openReport(options.output || './baseline-report.html');
      }

      // Exit with appropriate code
      const hasErrors = results.some(r => r.baselineStatus === 'error');
      const hasWarnings = results.some(r => r.baselineStatus === 'warning');
      
      if (hasErrors) {
        process.exit(1);
      } else if (hasWarnings && config.failOn?.includes('warning')) {
        process.exit(1);
      }

    } catch (error) {
      spinner.fail('Scan failed');
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  }

  private async resolveFiles(patterns: string[], config: BaselineConfig): Promise<string[]> {
    const defaultPatterns = [
      '**/*.{html,htm,css,scss,sass,less,js,jsx,ts,tsx,mjs,cjs}',
      '!node_modules/**',
      '!dist/**',
      '!build/**',
      '!coverage/**',
    ];

    const searchPatterns = patterns.length > 0 ? patterns : 
                          config.include.length > 0 ? config.include : defaultPatterns;

    const excludePatterns = config.exclude || [
      'node_modules/**',
      'dist/**',
      'build/**',
      '.git/**',
    ];

    const allFiles = new Set<string>();

    for (const pattern of searchPatterns) {
      const files = await glob(pattern, {
        ignore: excludePatterns,
        absolute: true,
      });
      files.forEach(file => allFiles.add(file));
    }

    return Array.from(allFiles).sort();
  }

  private async scanFiles(
    files: string[], 
    config: BaselineConfig, 
    options: CLIOptions
  ): Promise<ScanResult[]> {
    const results: ScanResult[] = [];
    let current = 0;

    const progressSpinner = ora().start();

    for (const filePath of files) {
      current++;
      progressSpinner.text = `🔍 Scanning ${chalk.cyan(filePath.split('/').pop())} (${current}/${files.length})`;

      try {
        const result = await this.scanFile(filePath, config);
        results.push(result);

        // Show progress for individual files if verbose
        if (options.verbose && result.features.length > 0) {
          progressSpinner.info(`Found ${result.features.length} features in ${filePath}`);
          progressSpinner.start();
        }

      } catch (error) {
        console.warn(chalk.yellow(`⚠️  Failed to scan ${filePath}: ${error instanceof Error ? error.message : 'Unknown error'}`));
      }
    }

    progressSpinner.succeed(`✅ Scanned ${files.length} files`);
    return results;
  }

  private async scanFile(filePath: string, config: BaselineConfig): Promise<ScanResult> {
    const startTime = Date.now();
    const content = await readFile(filePath, 'utf-8');
    const ext = extname(filePath).toLowerCase();
    
    let parser: any;
    let parserName: 'html' | 'css' | 'javascript' | 'typescript';

    // Determine parser based on file extension
    if (['.html', '.htm', '.xhtml'].includes(ext)) {
      parser = this.parsers.html;
      parserName = 'html';
    } else if (['.css', '.scss', '.sass', '.less'].includes(ext)) {
      parser = this.parsers.css;
      parserName = 'css';
    } else if (['.js', '.jsx', '.mjs', '.cjs'].includes(ext)) {
      parser = this.parsers.javascript;
      parserName = 'javascript';
    } else if (['.ts', '.tsx'].includes(ext)) {
      parser = this.parsers.javascript;
      parserName = 'typescript';
    } else {
      throw new Error(`Unsupported file type: ${ext}`);
    }

    const features = await parser.parse(content, filePath, config);
    const scanDuration = Date.now() - startTime;

    // Determine overall status
    const hasErrors = features.some((f: FeatureUsage) => f.severity === 'error');
    const hasWarnings = features.some((f: FeatureUsage) => f.severity === 'warning');
    
    const baselineStatus = hasErrors ? 'error' : hasWarnings ? 'warning' : 'compliant';

    return {
      file: resolve(filePath),
      features,
      baselineStatus,
      linesScanned: content.split('\n').length,
      fileSize: Buffer.byteLength(content, 'utf-8'),
      scanDuration,
      parser: parserName,
    };
  }

  private calculateStats(results: ScanResult[]): ProjectStats {
    const totalFiles = results.length;
    const totalFeatures = results.reduce((sum, r) => sum + r.features.length, 0);
    
    const statusBreakdown = {
      compliant: results.filter(r => r.baselineStatus === 'compliant').length,
      warning: results.filter(r => r.baselineStatus === 'warning').length,
      error: results.filter(r => r.baselineStatus === 'error').length,
    };

    const groupBreakdown: Record<string, number> = {};
    results.forEach(result => {
      result.features.forEach(feature => {
        groupBreakdown[feature.group || 'unknown'] = (groupBreakdown[feature.group || 'unknown'] || 0) + 1;
      });
    });

    const topIssues = results
      .filter(r => r.features.length > 0)
      .map(r => ({
        file: r.file,
        issueCount: r.features.filter(f => f.severity !== 'info').length,
      }))
      .sort((a, b) => b.issueCount - a.issueCount)
      .slice(0, 10);

    const complianceScore = totalFiles > 0 ? 
      Math.round((statusBreakdown.compliant / totalFiles) * 100) : 100;

    return {
      totalFiles,
      totalFeatures,
      statusBreakdown,
      groupBreakdown,
      topIssues,
      complianceScore,
    };
  }

  private async displayResults(result: ProjectScanResult, options: CLIOptions): Promise<void> {
    if (options.silent) return;

    const { stats } = result;
    
    // Display summary
    console.log('\n' + this.createSummaryBox(stats));
    
    // Display detailed results if not errors-only or if there are issues
    const hasIssues = stats.statusBreakdown.error > 0 || stats.statusBreakdown.warning > 0;
    
    if (!options.errorsOnly || hasIssues) {
      console.log('\n' + this.createResultsTable(result, options));
    }

    // Display feature breakdown
    if (options.verbose) {
      console.log('\n' + this.createFeatureBreakdown(stats));
    }

    // Display recommendations
    if (hasIssues) {
      console.log('\n' + this.createRecommendations(result));
    }
  }

  private createSummaryBox(stats: ProjectStats): string {
    const { statusBreakdown, complianceScore } = stats;
    
    const scoreColor = complianceScore >= 90 ? 'green' : 
                      complianceScore >= 70 ? 'yellow' : 'red';
    
    const scoreIcon = complianceScore >= 90 ? '🎉' : 
                     complianceScore >= 70 ? '⚠️' : '❌';

    const summaryContent = `
${chalk.bold('📊 Scan Results Summary')}

${chalk.cyan('Files Scanned:')} ${stats.totalFiles.toLocaleString()}
${chalk.cyan('Features Found:')} ${stats.totalFeatures.toLocaleString()}

${chalk.green('✅ Compliant:')} ${statusBreakdown.compliant}
${chalk.yellow('⚠️  Warnings:')} ${statusBreakdown.warning}
${chalk.red('❌ Errors:')} ${statusBreakdown.error}

${chalk.bold('Compliance Score:')} ${chalk[scoreColor](scoreIcon + ' ' + complianceScore + '%')}
`;

    return boxen(summaryContent.trim(), {
      padding: 1,
      borderStyle: 'round',
      borderColor: scoreColor,
    });
  }

  private createResultsTable(result: ProjectScanResult, options: CLIOptions): string {
    const tableData = [
      [
        chalk.bold('File'),
        chalk.bold('Parser'),
        chalk.bold('Features'),
        chalk.bold('Status'),
        chalk.bold('Issues')
      ]
    ];

    result.files
      .filter(file => !options.errorsOnly || file.baselineStatus !== 'compliant')
      .forEach(file => {
        const fileName = file.file.split('/').pop() || file.file;
        const statusIcon = file.baselineStatus === 'compliant' ? '✅' :
                          file.baselineStatus === 'warning' ? '⚠️' : '❌';
        
        const statusColor = file.baselineStatus === 'compliant' ? 'green' :
                           file.baselineStatus === 'warning' ? 'yellow' : 'red';

        const issueCount = file.features.filter(f => f.severity !== 'info').length;

        tableData.push([
          fileName,
          file.parser,
          file.features.length.toString(),
          chalk[statusColor](`${statusIcon} ${file.baselineStatus}`),
          issueCount > 0 ? chalk.red(issueCount.toString()) : chalk.green('0')
        ]);
      });

    return table(tableData, {
      columnDefault: { wrapWord: true },
      columns: [
        { width: 30 },
        { width: 12 },
        { width: 10, alignment: 'center' },
        { width: 15 },
        { width: 10, alignment: 'center' },
      ],
    });
  }

  private createFeatureBreakdown(stats: ProjectStats): string {
    const groupData = Object.entries(stats.groupBreakdown)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8);

    const tableData = [
      [chalk.bold('Feature Group'), chalk.bold('Count'), chalk.bold('Percentage')]
    ];

    groupData.forEach(([group, count]) => {
      const percentage = Math.round((count / stats.totalFeatures) * 100);
      tableData.push([
        group,
        count.toString(),
        `${percentage}%`
      ]);
    });

    const breakdownTable = table(tableData, {
      columnDefault: { alignment: 'center' },
      columns: [
        { width: 20, alignment: 'left' },
        { width: 10 },
        { width: 12 },
      ],
    });

    return boxen(breakdownTable, {
      padding: 1,
      borderStyle: 'round',
      borderColor: 'cyan',
      title: '📈 Feature Breakdown',
      titleAlignment: 'center',
    });
  }

  private createRecommendations(result: ProjectScanResult): string {
    const recommendations = [
      '💡 Recommendations:',
      '',
    ];

    if (result.stats.statusBreakdown.error > 0) {
      recommendations.push('🔴 Fix critical errors by using polyfills or alternative approaches');
    }
    
    if (result.stats.statusBreakdown.warning > 0) {
      recommendations.push('🟡 Consider providing fallbacks for newly available features');
    }

    if (result.stats.complianceScore < 90) {
      recommendations.push('📊 Run `baseline-guard report` to see detailed compliance analysis');
      recommendations.push('🎯 Consider updating your baseline target for better compatibility');
    }

    recommendations.push('');
    recommendations.push('📚 Learn more: https://baseline-guard.dev/docs');

    return boxen(recommendations.join('\n'), {
      padding: 1,
      borderStyle: 'round',
      borderColor: 'blue',
      title: '💡 Next Steps',
      titleAlignment: 'center',
    });
  }

  private async generateReports(result: ProjectScanResult, options: CLIOptions): Promise<void> {
    const spinner = ora('📄 Generating reports...').start();

    try {
      switch (options.format) {
        case 'html':
          const htmlPath = options.output || './baseline-report.html';
          await generateHTMLReport(result, htmlPath);
          spinner.succeed(`HTML report generated: ${htmlPath}`);
          break;

        case 'json':
          const jsonPath = options.output || './baseline-report.json';
          await require('fs/promises').writeFile(jsonPath, JSON.stringify(result, null, 2));
          spinner.succeed(`JSON report generated: ${jsonPath}`);
          break;

        case 'junit':
          const junitPath = options.output || './baseline-report.xml';
          await require('../utils/reporters.js').generateJUnitReport(result, junitPath);
          spinner.succeed(`JUnit report generated: ${junitPath}`);
          break;

        default:
          spinner.info('No additional reports generated');
      }
    } catch (error) {
      spinner.fail('Failed to generate reports');
      throw error;
    }
  }

  private async openReport(reportPath: string): Promise<void> {
    try {
      await open(reportPath);
    } catch (error) {
      console.warn(chalk.yellow('⚠️  Could not open report automatically'));
    }
  }
}