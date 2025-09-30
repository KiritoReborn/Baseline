/**
 * Configuration utilities
 */

import { readFile } from 'fs/promises';
import { resolve } from 'path';
import { existsSync } from 'fs';
import type { BaselineConfig } from '../types.js';

export const DEFAULT_CONFIG: BaselineConfig = {
  target: 'widely-available',
  include: [],
  exclude: [
    'node_modules/**',
    'dist/**',
    'build/**',
    '.git/**',
  ],
  failOn: ['error'],
  rules: {
    css: 'error',
    javascript: 'error',
    html: 'error',
    typescript: 'error',
  },
  reporters: ['console'],
  ignore: [],
  experimental: false,
};

export async function loadConfig(configPath?: string): Promise<BaselineConfig> {
  // Try to find config file
  const possiblePaths = [
    configPath,
    './baseline.config.json',
    './baseline.config.js',
    './.baselinerc',
    './.baselinerc.json',
    './package.json',
  ].filter(Boolean) as string[];

  for (const path of possiblePaths) {
    if (existsSync(path)) {
      try {
        const config = await loadConfigFromFile(path);
        if (config) {
          return mergeConfigs(DEFAULT_CONFIG, config);
        }
      } catch (error) {
        console.warn(`Warning: Failed to load config from ${path}`);
      }
    }
  }

  return DEFAULT_CONFIG;
}

async function loadConfigFromFile(filePath: string): Promise<Partial<BaselineConfig> | null> {
  const resolvedPath = resolve(filePath);
  
  try {
    if (filePath.endsWith('package.json')) {
      const packageJson = JSON.parse(await readFile(resolvedPath, 'utf-8'));
      return packageJson.baseline || packageJson.baselineGuard || null;
    }

    if (filePath.endsWith('.js')) {
      // For .js config files, we'd need to use dynamic import
      // For now, just handle JSON configs
      return null;
    }

    // JSON config
    const content = await readFile(resolvedPath, 'utf-8');
    return JSON.parse(content);
    
  } catch (error) {
    return null;
  }
}

function mergeConfigs(base: BaselineConfig, override: Partial<BaselineConfig>): BaselineConfig {
  return {
    ...base,
    ...override,
    exclude: [...(base.exclude || []), ...(override.exclude || [])],
    include: override.include?.length ? override.include : base.include,
    ignore: [...(base.ignore || []), ...(override.ignore || [])],
    rules: {
      ...base.rules,
      ...override.rules,
    },
    reporters: override.reporters?.length ? override.reporters : base.reporters,
    overrides: {
      ...base.overrides,
      ...override.overrides,
    },
  };
}

export function validateConfig(config: BaselineConfig): string[] {
  const errors: string[] = [];

  const validTargets = ['baseline-2023', 'baseline-2024', 'baseline-2025', 'widely-available', 'newly-available'];
  if (!validTargets.includes(config.target)) {
    errors.push(`Invalid target "${config.target}". Must be one of: ${validTargets.join(', ')}`);
  }

  const validSeverities = ['error', 'warn', 'info', 'off'];
  Object.entries(config.rules).forEach(([rule, severity]) => {
    if (!validSeverities.includes(severity)) {
      errors.push(`Invalid severity "${severity}" for rule "${rule}". Must be one of: ${validSeverities.join(', ')}`);
    }
  });

  return errors;
}