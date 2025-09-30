/**
 * Init Command - Project initialization with beautiful setup
 */

import { writeFile, access } from 'fs/promises';
import { resolve } from 'path';
import chalk from 'chalk';
import ora from 'ora';
import boxen from 'boxen';
import inquirer from 'inquirer';
import type { BaselineConfig, CLIOptions } from '../types.js';

export class InitCommand {
  async execute(options: CLIOptions): Promise<void> {
    console.log(boxen(
      chalk.cyan('🛠️  Initialize Baseline Guard Configuration\n\n') +
      chalk.gray('This will create a baseline.config.json file in your project'),
      {
        padding: 1,
        borderStyle: 'round',
        borderColor: 'cyan',
        title: '✨ Setup',
        titleAlignment: 'center',
      }
    ));

    try {
      // Check if config already exists
      const configPath = resolve('./baseline.config.json');
      try {
        await access(configPath);
        const { overwrite } = await inquirer.prompt([{
          type: 'confirm',
          name: 'overwrite',
          message: 'Configuration file already exists. Overwrite?',
          default: false,
        }]);
        
        if (!overwrite) {
          console.log(chalk.yellow('⚠️  Setup cancelled'));
          return;
        }
      } catch {
        // File doesn't exist, continue
      }

      // Gather configuration through interactive prompts
      const config = await this.gatherConfiguration();
      
      // Create configuration file
      const spinner = ora('📝 Creating configuration file...').start();
      await writeFile(configPath, JSON.stringify(config, null, 2), 'utf-8');
      spinner.succeed('Configuration file created');

      // Create .gitignore entry if needed
      await this.updateGitignore();

      // Display next steps
      this.displayNextSteps();

    } catch (error) {
      console.error(chalk.red('❌ Setup failed:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  }

  private async gatherConfiguration(): Promise<BaselineConfig> {
    console.log(chalk.cyan('\n📋 Configuration Questions\n'));

    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'target',
        message: 'What Baseline target would you like to use?',
        choices: [
          { name: '🌟 Widely Available - Most stable features (recommended)', value: 'widely-available' },
          { name: '🆕 Newly Available - Recently stabilized features', value: 'newly-available' },
          { name: '📅 Baseline 2025 - Latest yearly snapshot', value: 'baseline-2025' },
          { name: '📅 Baseline 2024 - Previous yearly snapshot', value: 'baseline-2024' },
          { name: '📅 Baseline 2023 - Conservative yearly snapshot', value: 'baseline-2023' },
        ],
        default: 'widely-available'
      },
      {
        type: 'checkbox',
        name: 'include',
        message: 'Which file patterns should be included?',
        choices: [
          { name: 'HTML files (*.html, *.htm)', value: '**/*.{html,htm}', checked: true },
          { name: 'CSS files (*.css, *.scss, *.sass)', value: '**/*.{css,scss,sass,less}', checked: true },
          { name: 'JavaScript files (*.js, *.jsx, *.mjs)', value: '**/*.{js,jsx,mjs,cjs}', checked: true },
          { name: 'TypeScript files (*.ts, *.tsx)', value: '**/*.{ts,tsx}', checked: true },
          { name: 'Vue files (*.vue)', value: '**/*.vue' },
          { name: 'Svelte files (*.svelte)', value: '**/*.svelte' },
        ]
      },
      {
        type: 'checkbox',
        name: 'exclude',
        message: 'Which directories should be excluded?',
        choices: [
          { name: 'node_modules', value: 'node_modules/**', checked: true },
          { name: 'dist/build directories', value: '{dist,build}/**', checked: true },
          { name: 'Test files', value: '**/*.{test,spec}.{js,ts,jsx,tsx}' },
          { name: 'Configuration files', value: '{*.config.js,*.config.ts}' },
          { name: 'Documentation', value: '{docs,documentation}/**' },
        ]
      },
      {
        type: 'list',
        name: 'cssRule',
        message: 'How should CSS compliance issues be handled?',
        choices: [
          { name: '🔴 Error - Fail build on issues', value: 'error' },
          { name: '🟡 Warn - Show warnings but continue', value: 'warn' },
          { name: '🔵 Info - Show informational messages', value: 'info' },
          { name: '⚪ Off - Disable CSS checking', value: 'off' },
        ],
        default: 'error'
      },
      {
        type: 'list',
        name: 'jsRule',
        message: 'How should JavaScript compliance issues be handled?',
        choices: [
          { name: '🔴 Error - Fail build on issues', value: 'error' },
          { name: '🟡 Warn - Show warnings but continue', value: 'warn' },
          { name: '🔵 Info - Show informational messages', value: 'info' },
          { name: '⚪ Off - Disable JavaScript checking', value: 'off' },
        ],
        default: 'error'
      },
      {
        type: 'checkbox',
        name: 'reporters',
        message: 'Which output formats would you like?',
        choices: [
          { name: '📺 Console - Terminal output', value: 'console', checked: true },
          { name: '📄 HTML - Beautiful web report', value: 'html', checked: true },
          { name: '📊 JSON - Machine readable', value: 'json' },
          { name: '🧪 JUnit - CI/CD integration', value: 'junit' },
          { name: '🐙 GitHub Annotations', value: 'github-annotation' },
          { name: '🦊 GitLab Code Quality', value: 'gitlab-codequality' },
        ]
      },
      {
        type: 'checkbox',
        name: 'failOn',
        message: 'When should the build fail?',
        choices: [
          { name: '🔴 On errors', value: 'error', checked: true },
          { name: '🟡 On warnings', value: 'warning' },
        ]
      },
      {
        type: 'confirm',
        name: 'experimental',
        message: 'Enable experimental features?',
        default: false
      }
    ]);

    return {
      target: answers.target,
      include: answers.include,
      exclude: answers.exclude,
      rules: {
        css: answers.cssRule,
        javascript: answers.jsRule,
        html: answers.jsRule, // Use same as JS for simplicity
        typescript: answers.jsRule,
      },
      reporters: answers.reporters,
      failOn: answers.failOn,
      ignore: [],
      experimental: answers.experimental,
    };
  }

  private async updateGitignore(): Promise<void> {
    try {
      const gitignorePath = resolve('./.gitignore');
      
      // Check if .gitignore exists and if it already has our entries
      try {
        const { access: fs } = await import('fs/promises');
        const { readFile } = await import('fs/promises');
        const content = await readFile(gitignorePath, 'utf-8');
        
        if (content.includes('baseline-report.html') && content.includes('baseline-report.json')) {
          return; // Already configured
        }
      } catch {
        // .gitignore doesn't exist or couldn't read it
      }

      const { addToGitignore } = await inquirer.prompt([{
        type: 'confirm',
        name: 'addToGitignore',
        message: 'Add Baseline Guard output files to .gitignore?',
        default: true,
      }]);

      if (addToGitignore) {
        const { appendFile } = await import('fs/promises');
        const gitignoreEntries = `
# Baseline Guard reports
baseline-report.html
baseline-report.json
baseline-report.xml
`;
        await appendFile(gitignorePath, gitignoreEntries, 'utf-8');
        console.log(chalk.green('✅ Updated .gitignore'));
      }
    } catch (error) {
      console.warn(chalk.yellow('⚠️  Could not update .gitignore'));
    }
  }

  private displayNextSteps(): void {
    const nextSteps = `
🎉 Setup Complete!

${chalk.cyan('Next Steps:')}

1. ${chalk.bold('Run your first scan:')}
   ${chalk.gray('baseline-guard scan')}

2. ${chalk.bold('Add to package.json scripts:')}
   ${chalk.gray('"baseline": "baseline-guard scan"')}

3. ${chalk.bold('Integrate with CI/CD:')}
   ${chalk.gray('baseline-guard ci --platform github')}

4. ${chalk.bold('Generate detailed report:')}
   ${chalk.gray('baseline-guard scan --format html --open')}

${chalk.cyan('Configuration files created:')}
• ${chalk.green('baseline.config.json')} - Main configuration
• ${chalk.green('.gitignore')} - Updated with report files

${chalk.cyan('Learn more:')}
• Documentation: https://baseline-guard.dev/docs
• Examples: https://baseline-guard.dev/examples
• Community: https://github.com/baseline-guard/baseline-guard
`;

    console.log(boxen(nextSteps.trim(), {
      padding: 1,
      borderStyle: 'round',
      borderColor: 'green',
      title: '🚀 Ready to Go!',
      titleAlignment: 'center',
    }));
  }
}

/**
 * Report Command - Advanced reporting and analytics
 */
export class ReportCommand {
  async execute(options: CLIOptions): Promise<void> {
    console.log(boxen(
      chalk.cyan('📊 Advanced Baseline Guard Reporting\n\n') +
      chalk.gray('Generate comprehensive compliance reports and analytics'),
      {
        padding: 1,
        borderStyle: 'round',
        borderColor: 'cyan',
        title: '📈 Analytics',
        titleAlignment: 'center',
      }
    ));

    // For now, redirect to scan with HTML output
    console.log(chalk.yellow('⚠️  Advanced reporting coming soon!'));
    console.log(chalk.gray('For now, use: baseline-guard scan --format html --open'));
  }
}

/**
 * Stats Command - Project statistics and insights
 */
export class StatsCommand {
  async execute(options: CLIOptions): Promise<void> {
    console.log(boxen(
      chalk.cyan('📈 Baseline Guard Statistics\n\n') +
      chalk.gray('Analyze your project\'s Baseline compliance trends'),
      {
        padding: 1,
        borderStyle: 'round',
        borderColor: 'cyan',
        title: '📊 Insights',
        titleAlignment: 'center',
      }
    ));

    console.log(chalk.yellow('⚠️  Statistics dashboard coming soon!'));
    console.log(chalk.gray('This will show compliance trends, feature adoption, and recommendations'));
  }
}

/**
 * Watch Command - File watching with real-time feedback
 */
export class WatchCommand {
  async execute(files: string[], options: CLIOptions): Promise<void> {
    console.log(boxen(
      chalk.cyan('👀 Baseline Guard Watch Mode\n\n') +
      chalk.gray('Monitor files for changes and run compliance checks'),
      {
        padding: 1,
        borderStyle: 'round',
        borderColor: 'cyan',
        title: '🔄 Live Monitoring',
        titleAlignment: 'center',
      }
    ));

    console.log(chalk.yellow('⚠️  Watch mode coming soon!'));
    console.log(chalk.gray('This will monitor your files and run checks on changes'));
    console.log(chalk.gray('For now, use your IDE\'s file watcher or CI/CD integration'));
  }
}