/**
 * Lookup Command - Feature information lookup
 */

import chalk from 'chalk';
import boxen from 'boxen';
import { table } from 'table';
import { baselineEngine } from '../core/baseline.js';
import type { CLIOptions } from '../types.js';

export class LookupCommand {
  async execute(query: string, options: CLIOptions): Promise<void> {
    if (!query) {
      console.error(chalk.red('❌ Please provide a feature to lookup'));
      console.log(chalk.gray('Example: baseline-guard lookup "grid-template-columns"'));
      process.exit(1);
    }

    try {
      console.log(boxen(
        chalk.cyan('🔍 Feature Lookup\n\n') +
        chalk.gray(`Searching for: "${query}"`),
        {
          padding: 1,
          borderStyle: 'round',
          borderColor: 'cyan',
          title: '🔎 Search',
          titleAlignment: 'center',
        }
      ));

      // Try exact lookup first
      const exactFeature = await baselineEngine.getFeature(query);
      if (exactFeature) {
        this.displayFeature(exactFeature);
        return;
      }

      // Try search
      const searchResults = await baselineEngine.searchFeatures(query, 10);
      if (searchResults.length === 0) {
        console.log(chalk.yellow('⚠️  No features found matching your query'));
        console.log(chalk.gray('Try searching for CSS properties, JavaScript APIs, or HTML elements'));
        return;
      }

      if (searchResults.length === 1) {
        this.displayFeature(searchResults[0]);
      } else {
        this.displaySearchResults(searchResults);
      }

    } catch (error) {
      console.error(chalk.red('❌ Lookup failed:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  }

  private displayFeature(feature: any): void {
    const statusIcon = feature.baseline === 'widely' ? '🟢' :
                      feature.baseline === 'newly' ? '🟡' :
                      feature.baseline === 'limited' ? '🟠' : '🔴';
    
    const statusColor = feature.baseline === 'widely' ? 'green' :
                       feature.baseline === 'newly' ? 'yellow' :
                       feature.baseline === 'limited' ? 'yellow' : 'red';

    const featureInfo = `
${chalk.bold.cyan('Feature:')} ${feature.name || feature.id}
${chalk.bold.cyan('ID:')} ${feature.id}
${chalk.bold.cyan('Group:')} ${feature.group}
${chalk.bold.cyan('Status:')} ${chalk[statusColor](`${statusIcon} ${feature.baseline || 'Not available'}`)}

${chalk.bold.cyan('Description:')}
${feature.description || 'No description available'}

${feature.baseline_low_date ? `${chalk.bold.cyan('Newly Available:')} ${feature.baseline_low_date}` : ''}
${feature.baseline_high_date ? `${chalk.bold.cyan('Widely Available:')} ${feature.baseline_high_date}` : ''}

${chalk.bold.cyan('Compatibility Features:')}
${feature.compat_features ? feature.compat_features.slice(0, 5).map((f: string) => `• ${f}`).join('\n') : 'No specific compatibility data available'}
`;

    console.log(boxen(featureInfo.trim(), {
      padding: 1,
      borderStyle: 'round',
      borderColor: statusColor,
      title: `${statusIcon} ${feature.name || feature.id}`,
      titleAlignment: 'center',
    }));
  }

  private displaySearchResults(results: any[]): void {
    console.log(chalk.cyan('\n🔍 Search Results:\n'));

    const tableData = [
      [
        chalk.bold('Feature'),
        chalk.bold('Group'),
        chalk.bold('Status'),
        chalk.bold('Description')
      ]
    ];

    results.forEach(feature => {
      const statusIcon = feature.baseline === 'widely' ? '🟢' :
                        feature.baseline === 'newly' ? '🟡' :
                        feature.baseline === 'limited' ? '🟠' : '🔴';
      
      const statusColor = feature.baseline === 'widely' ? 'green' :
                         feature.baseline === 'newly' ? 'yellow' :
                         feature.baseline === 'limited' ? 'yellow' : 'red';

      tableData.push([
        feature.name || feature.id,
        feature.group,
        chalk[statusColor](`${statusIcon} ${feature.baseline || 'N/A'}`),
        (feature.description || '').substring(0, 50) + '...'
      ]);
    });

    console.log(table(tableData, {
      columnDefault: { wrapWord: true },
      columns: [
        { width: 25 },
        { width: 12 },
        { width: 15 },
        { width: 35 },
      ],
    }));

    console.log(chalk.gray(`\nFound ${results.length} results. Use the exact feature ID for detailed information.`));
  }
}

/**
 * List Command - List all available features
 */
export class ListCommand {
  async execute(options: CLIOptions): Promise<void> {
    try {
      console.log(boxen(
        chalk.cyan('📋 Available Baseline Features\n\n') +
        chalk.gray('Listing all web platform features with Baseline status'),
        {
          padding: 1,
          borderStyle: 'round',
          borderColor: 'cyan',
          title: '🌐 Web Platform Features',
          titleAlignment: 'center',
        }
      ));

      // Get all features
      const allFeatures = await baselineEngine.getAllFeatures();
      
      if (allFeatures.length === 0) {
        console.log(chalk.yellow('⚠️  No features available'));
        return;
      }

      // Group by status
      const grouped = allFeatures.reduce((acc: any, feature: any) => {
        const status = feature.baseline || 'unknown';
        if (!acc[status]) acc[status] = [];
        acc[status].push(feature);
        return acc;
      }, {});

      // Display summary
      const summary = Object.entries(grouped).map(([status, features]: [string, any]) => {
        const icon = status === 'widely' ? '🟢' :
                    status === 'newly' ? '🟡' :
                    status === 'limited' ? '🟠' : '🔴';
        return `${icon} ${status}: ${features.length} features`;
      }).join('\n');

      console.log(boxen(summary, {
        padding: 1,
        borderStyle: 'round',
        borderColor: 'blue',
        title: '📊 Summary',
        titleAlignment: 'center',
      }));

      // Show most recent features
      const recentFeatures = allFeatures
        .filter((f: any) => f.baseline_high_date)
        .sort((a: any, b: any) => new Date(b.baseline_high_date).getTime() - new Date(a.baseline_high_date).getTime())
        .slice(0, 10);

      if (recentFeatures.length > 0) {
        console.log(chalk.cyan('\n🆕 Recently Widely Available:\n'));
        
        const recentTable = [
          [chalk.bold('Feature'), chalk.bold('Group'), chalk.bold('Available Since')]
        ];

        recentFeatures.forEach((feature: any) => {
          recentTable.push([
            feature.name || feature.id,
            feature.group,
            feature.baseline_high_date
          ]);
        });

        console.log(table(recentTable, {
          columnDefault: { wrapWord: true },
          columns: [
            { width: 30 },
            { width: 15 },
            { width: 15 },
          ],
        }));
      }

      console.log(chalk.gray(`\nTotal: ${allFeatures.length} features available`));
      console.log(chalk.gray('Use "baseline-guard lookup <feature>" for detailed information'));

    } catch (error) {
      console.error(chalk.red('❌ Failed to list features:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  }
}