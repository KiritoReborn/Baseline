/**
 * Stats Command - Project statistics and insights
 */

import chalk from 'chalk';
import boxen from 'boxen';
import { table } from 'table';
import { baselineEngine } from '../core/baseline.js';
import type { CLIOptions } from '../types.js';

export class StatsCommand {
  async execute(options: CLIOptions): Promise<void> {
    try {
      console.log(boxen(
        chalk.cyan('📈 Baseline Guard Statistics\n\n') +
        chalk.gray('Analyze web platform feature statistics and trends'),
        {
          padding: 1,
          borderStyle: 'round',
          borderColor: 'cyan',
          title: '📊 Insights',
          titleAlignment: 'center',
        }
      ));

      // Get engine statistics
      const stats = baselineEngine.getStatistics();
      
      // Display overall statistics
      this.displayOverallStats(stats);
      
      // Display group breakdown
      this.displayGroupBreakdown(stats);
      
      // Display recently added features
      if (stats.recentlyAdded.length > 0) {
        this.displayRecentFeatures(stats.recentlyAdded);
      }

    } catch (error) {
      console.error(chalk.red('❌ Failed to generate statistics:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  }

  private displayOverallStats(stats: any): void {
    const summary = `
${chalk.bold('Total Features:')} ${stats.totalFeatures.toLocaleString()}

${chalk.bold('By Baseline Status:')}
🟢 Widely Available: ${stats.byStatus.widely}
🟡 Newly Available: ${stats.byStatus.newly}  
🔴 Limited/Not Available: ${stats.byStatus.limited}

${chalk.bold('Recently Added:')} ${stats.recentlyAdded.length} features in last 6 months
`;

    console.log(boxen(summary.trim(), {
      padding: 1,
      borderStyle: 'round',
      borderColor: 'blue',
      title: '📊 Overview',
      titleAlignment: 'center',
    }));
  }

  private displayGroupBreakdown(stats: any): void {
    console.log(chalk.cyan('\n🔍 Feature Groups:\n'));

    const tableData = [
      [chalk.bold('Group'), chalk.bold('Features'), chalk.bold('Percentage')]
    ];

    const sortedGroups = Array.from(stats.byGroup.entries() as [string, number][])
      .sort(([, a], [, b]) => b - a);

    sortedGroups.forEach(([group, count]) => {
      const percentage = Math.round((count / stats.totalFeatures) * 100);
      tableData.push([
        group,
        count.toString(),
        `${percentage}%`
      ]);
    });

    console.log(table(tableData, {
      columnDefault: { alignment: 'center' },
      columns: [
        { width: 20, alignment: 'left' },
        { width: 12 },
        { width: 12 },
      ],
    }));
  }

  private displayRecentFeatures(recentFeatures: any[]): void {
    console.log(chalk.cyan('\n🆕 Recently Added Features:\n'));

    const tableData = [
      [chalk.bold('Feature'), chalk.bold('Group'), chalk.bold('Added')]
    ];

    recentFeatures.slice(0, 10).forEach(feature => {
      tableData.push([
        feature.name,
        feature.group,
        feature.baseline_low_date || 'Unknown'
      ]);
    });

    console.log(table(tableData, {
      columnDefault: { wrapWord: true },
      columns: [
        { width: 30 },
        { width: 15 },
        { width: 15 },
      ],
    }));

    if (recentFeatures.length > 10) {
      console.log(chalk.gray(`... and ${recentFeatures.length - 10} more`));
    }
  }
}