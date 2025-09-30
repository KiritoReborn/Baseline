/**
 * Init Command - Project initialization with beautiful setup
 */

import { writeFile, access } from 'fs/promises';
import { resolve } from 'path';
import chalk from 'chalk';
import ora from 'ora';
import boxen from 'boxen';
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
        console.log(chalk.yellow('⚠️  Configuration file already exists'));
        return;
      } catch {
        // File doesn't exist, continue
      }

      // Create basic configuration
      const config = this.createDefaultConfiguration();
      
      // Create configuration file
      const spinner = ora('📝 Creating configuration file...').start();
      await writeFile(configPath, JSON.stringify(config, null, 2), 'utf-8');
      spinner.succeed('Configuration file created');

      // Display next steps
      this.displayNextSteps();

    } catch (error) {
      console.error(chalk.red('❌ Setup failed:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  }

  private createDefaultConfiguration(): BaselineConfig {
    return {
      target: 'widely-available',
      include: [
        '**/*.{html,htm}',
        '**/*.{css,scss,sass,less}',
        '**/*.{js,jsx,mjs,cjs}',
        '**/*.{ts,tsx}'
      ],
      exclude: [
        'node_modules/**',
        'dist/**',
        'build/**',
        '**/*.{test,spec}.{js,ts,jsx,tsx}'
      ],
      rules: {
        css: 'error',
        javascript: 'error',
        html: 'error',
        typescript: 'error',
      },
      reporters: ['console', 'html'],
      failOn: ['error'],
      ignore: [],
      experimental: false,
    };
  }

  private displayNextSteps(): void {
    const nextSteps = `
🎉 Setup Complete!

${chalk.cyan('Next Steps:')}

1. ${chalk.bold('Run your first scan:')}
   ${chalk.gray('baseline-guard scan')}

2. ${chalk.bold('Generate HTML report:')}
   ${chalk.gray('baseline-guard scan --format html --open')}

3. ${chalk.bold('Add to package.json scripts:')}
   ${chalk.gray('"baseline": "baseline-guard scan"')}

${chalk.cyan('Configuration created:')}
• ${chalk.green('baseline.config.json')} - Main configuration

${chalk.cyan('Learn more:')}
• Documentation: https://baseline-guard.dev/docs
• GitHub: https://github.com/baseline-guard/baseline-guard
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