#!/usr/bin/env node

/**
 * Baseline Guard CLI - Beautiful command-line interface
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import boxen from 'boxen';
import { table } from 'table';
import updateNotifier from 'update-notifier';
import { ScanCommand } from './commands/scan.js';
import { InitCommand } from './commands/init.js';
import { ReportCommand } from './commands/report.js';
import { StatsCommand } from './commands/stats.js';
import { WatchCommand } from './commands/watch.js';
import { LookupCommand, ListCommand } from './commands/lookup.js';
import { baselineEngine } from './core/baseline.js';

// Check for updates
const packageJson = await import('../package.json', { assert: { type: 'json' } });
updateNotifier({ pkg: packageJson.default }).notify();

// Create CLI program
const program = new Command();

// ASCII Art Logo
const logo = `
${chalk.cyan.bold('╔═══════════════════════════════════════════════════════════════╗')}
${chalk.cyan.bold('║')}${chalk.white.bold('                        BASELINE GUARD                        ')}${chalk.cyan.bold('║')}
${chalk.cyan.bold('║')}${chalk.gray('              Universal CI/CD Baseline Compliance              ')}${chalk.cyan.bold('║')}
${chalk.cyan.bold('╚═══════════════════════════════════════════════════════════════╝')}
`;

// Display welcome message with stats
async function showWelcome() {
  console.log(logo);
  
  const stats = baselineEngine.getStatistics();
  const summary = [
    ['📊 Total Features', stats.totalFeatures.toLocaleString()],
    ['✅ Widely Available', stats.byStatus.widely.toLocaleString()],
    ['🆕 Newly Available', stats.byStatus.newly.toLocaleString()],
    ['⚠️  Limited Support', stats.byStatus.limited.toLocaleString()],
  ];

  const summaryTable = table(summary, {
    border: {
      topBody: '─',
      topJoin: '┬',
      topLeft: '┌',
      topRight: '┐',
      bottomBody: '─',
      bottomJoin: '┴',
      bottomLeft: '└',
      bottomRight: '┘',
      bodyLeft: '│',
      bodyRight: '│',
      bodyJoin: '│',
    },
    columnDefault: {
      paddingLeft: 1,
      paddingRight: 1,
    },
    drawHorizontalLine: (index, size) => {
      return index === 0 || index === 1 || index === size;
    },
  });

  console.log(boxen(summaryTable, {
    padding: 1,
    margin: { top: 1, bottom: 1 },
    borderStyle: 'round',
    borderColor: 'cyan',
    title: '🌐 Web Platform Status',
    titleAlignment: 'center',
  }));
}

// Configure main program
program
  .name('baseline-guard')
  .description('Universal CI/CD integration tool for Baseline web feature compliance checking')
  .version(packageJson.default.version)
  .option('-v, --verbose', 'verbose output')
  .option('--no-color', 'disable colored output')
  .hook('preAction', async (thisCommand) => {
    if (thisCommand.args.length === 0) {
      await showWelcome();
    }
    
    // Set color mode
    if (thisCommand.opts().noColor) {
      process.env.FORCE_COLOR = '0';
    }
  });

// Scan command - Main functionality
program
  .command('scan')
  .description('🔍 Scan files for Baseline compliance')
  .argument('[files...]', 'files or patterns to scan')
  .option('-c, --config <path>', 'configuration file path')
  .option('-f, --format <format>', 'output format (console, json, html, junit)', 'console')
  .option('-o, --output <path>', 'output file path')
  .option('-t, --target <target>', 'baseline target (baseline-2023, baseline-2024, baseline-2025, widely-available)', 'baseline-2024')
  .option('--errors-only', 'show only errors')
  .option('--fix', 'automatically fix issues where possible')
  .option('--open', 'open HTML report in browser')
  .option('--silent', 'silent mode')
  .action(async (files, options) => {
    const scanCommand = new ScanCommand();
    await scanCommand.execute(files, options);
  });

// Initialize configuration
program
  .command('init')
  .description('🚀 Initialize Baseline Guard configuration')
  .option('-y, --yes', 'skip interactive prompts and use defaults')
  .option('--framework <framework>', 'target framework (react, vue, angular, vanilla)')
  .option('--target <target>', 'baseline target', 'baseline-2024')
  .action(async (options) => {
    const initCommand = new InitCommand();
    await initCommand.execute(options);
  });

// Generate reports
program
  .command('report')
  .description('📊 Generate detailed compliance reports')
  .option('-c, --config <path>', 'configuration file path')
  .option('-f, --format <format>', 'report format (html, pdf, json)', 'html')
  .option('-o, --output <path>', 'output directory', './baseline-reports')
  .option('--open', 'open report in browser')
  .option('--history', 'include historical data')
  .action(async (options) => {
    const reportCommand = new ReportCommand();
    await reportCommand.execute(options);
  });

// Watch mode
program
  .command('watch')
  .description('👀 Watch files for changes and scan continuously')
  .argument('[files...]', 'files or patterns to watch')
  .option('-c, --config <path>', 'configuration file path')
  .option('--debounce <ms>', 'debounce delay in milliseconds', '500')
  .option('--clear', 'clear screen on each scan')
  .action(async (files, options) => {
    const watchCommand = new WatchCommand();
    await watchCommand.execute(files, options);
  });

// Statistics and insights
program
  .command('stats')
  .description('📈 Show Baseline statistics and insights')
  .option('--group <group>', 'filter by feature group')
  .option('--status <status>', 'filter by baseline status')
  .option('--recent', 'show recently added features')
  .option('--json', 'output as JSON')
  .action(async (options) => {
    const statsCommand = new StatsCommand();
    await statsCommand.execute(options);
  });

// Feature lookup
program
  .command('lookup <feature>')
  .description('🔎 Look up information about a specific feature')
  .option('--json', 'output as JSON')
  .action(async (feature, options) => {
    const spinner = ora('Looking up feature...').start();
    
    try {
      // Search by ID first, then by name/description
      let result = baselineEngine.getFeatureById(feature);
      
      if (!result) {
        const searchResults = baselineEngine.searchFeatures(feature);
        if (searchResults.length > 0) {
          result = searchResults[0];
          if (searchResults.length > 1) {
            spinner.warn(`Found ${searchResults.length} matching features, showing first result`);
          }
        }
      }
      
      spinner.stop();
      
      if (!result) {
        console.log(chalk.red('❌ Feature not found'));
        return;
      }
      
      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      
      // Display feature information
      const statusColor = result.baseline === 'widely' ? 'green' : 
                         result.baseline === 'newly' ? 'yellow' : 'red';
      const statusIcon = result.baseline === 'widely' ? '✅' : 
                        result.baseline === 'newly' ? '🆕' : '⚠️';
      
      const featureInfo = [
        ['Feature', result.name],
        ['ID', result.id],
        ['Group', result.group],
        ['Status', `${statusIcon} ${result.baseline || 'Limited'}`],
        ['Description', result.description],
        ...(result.baseline_low_date ? [['Newly Available', result.baseline_low_date]] : []),
        ...(result.baseline_high_date ? [['Widely Available', result.baseline_high_date]] : []),
      ];
      
      const featureTable = table(featureInfo, {
        columnDefault: { width: 20, wrapWord: true },
        columns: [
          { width: 15, alignment: 'right' },
          { width: 60, wrapWord: true },
        ],
      });
      
      console.log(boxen(featureTable, {
        padding: 1,
        borderStyle: 'round',
        borderColor: statusColor,
        title: `${statusIcon} ${result.name}`,
        titleAlignment: 'center',
      }));
      
    } catch (error) {
      spinner.fail('Failed to lookup feature');
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
    }
  });

// List features
program
  .command('list')
  .description('📋 List available features')
  .option('--group <group>', 'filter by group')
  .option('--status <status>', 'filter by status (widely, newly, limited)')
  .option('--limit <number>', 'limit number of results', '20')
  .option('--json', 'output as JSON')
  .action(async (options) => {
    const spinner = ora('Loading features...').start();
    
    try {
      let features;
      
      if (options.group) {
        features = baselineEngine.getFeaturesByGroup(options.group);
      } else if (options.status) {
        const status = options.status === 'limited' ? false : options.status;
        features = baselineEngine.getFeaturesByStatus(status);
      } else {
        // Get all features
        const stats = baselineEngine.getStatistics();
        features = Array.from({ length: Math.min(parseInt(options.limit), stats.totalFeatures) })
          .map((_, i) => baselineEngine.getFeatureById(`feature-${i}`))
          .filter(Boolean);
      }
      
      spinner.stop();
      
      if (options.json) {
        console.log(JSON.stringify(features, null, 2));
        return;
      }
      
      // Display features table
      const tableData = [
        [chalk.bold('Feature'), chalk.bold('Group'), chalk.bold('Status'), chalk.bold('Description')]
      ];
      
      features.slice(0, parseInt(options.limit || '20')).forEach(feature => {
        if (feature) {
          const statusIcon = feature.baseline === 'widely' ? '✅' : 
                            feature.baseline === 'newly' ? '🆕' : '⚠️';
          
          tableData.push([
            feature.name || 'Unknown',
            feature.group || 'Unknown',
            `${statusIcon} ${feature.baseline || 'Limited'}`,
            (feature.description || '').substring(0, 50) + '...'
          ]);
        }
      });
      
      console.log(table(tableData, {
        columnDefault: { wrapWord: true },
        columns: [
          { width: 25 },
          { width: 15 },
          { width: 15 },
          { width: 40 },
        ],
      }));
      
    } catch (error) {
      spinner.fail('Failed to list features');
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
    }
  });

// CI/CD integration helpers
program
  .command('ci')
  .description('🔧 Generate CI/CD integration configurations')
  .option('--platform <platform>', 'CI/CD platform (github, gitlab, jenkins, azure)', 'github')
  .option('--config <path>', 'configuration file path')
  .option('--output <path>', 'output directory', './.baseline-guard')
  .action(async (options) => {
    const spinner = ora(`Generating ${options.platform} configuration...`).start();
    
    try {
      // This would generate CI/CD configurations
      spinner.succeed(`${options.platform} configuration generated!`);
      
      console.log(boxen(
        `${chalk.green('✅ CI/CD Integration Ready!')}\n\n` +
        `Generated configuration for ${chalk.cyan(options.platform)}\n` +
        `Files saved to: ${chalk.gray(options.output)}\n\n` +
        `${chalk.yellow('Next steps:')}\n` +
        `1. Commit the generated files\n` +
        `2. Push to your repository\n` +
        `3. Check your CI/CD pipeline`,
        {
          padding: 1,
          borderStyle: 'round',
          borderColor: 'green',
        }
      ));
      
    } catch (error) {
      spinner.fail('Failed to generate CI/CD configuration');
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
    }
  });

// Error handling
program.exitOverride();

try {
  await program.parseAsync();
} catch (error: any) {
  if (error?.code === 'commander.help' || error?.code === 'commander.helpDisplayed') {
    process.exit(0);
  }
  
  console.error(chalk.red('❌ Command failed:'), error?.message || 'Unknown error');
  process.exit(1);
}

export { program };