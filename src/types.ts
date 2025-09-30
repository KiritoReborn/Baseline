/**
 * Core types and interfaces for Baseline Guard
 */

export type BaselineStatus = 'limited' | 'newly' | 'widely' | false;

export interface FeatureUsage {
  /** Unique identifier for the feature */
  feature: string;
  
  /** Line number where feature is used */
  line: number;
  
  /** Column number where feature is used */
  column: number;
  
  /** Current Baseline status */
  baselineStatus: BaselineStatus;
  
  /** Date when feature became newly available */
  firstAvailable?: string;
  
  /** Date when feature became widely available */
  widelyAvailable?: string;
  
  /** Human-readable feature name */
  name?: string;
  
  /** Feature description */
  description?: string;
  
  /** Feature group (css, javascript, html, etc.) */
  group?: string;
  
  /** Context around the usage */
  context?: string;
  
  /** Severity level */
  severity: 'error' | 'warning' | 'info';
  
  /** Suggested alternatives or polyfills */
  suggestions?: string[];
}

export interface ScanResult {
  /** File path that was scanned */
  file: string;
  
  /** Features found in the file */
  features: FeatureUsage[];
  
  /** Overall compliance status */
  baselineStatus: 'compliant' | 'warning' | 'error';
  
  /** Total number of lines scanned */
  linesScanned: number;
  
  /** File size in bytes */
  fileSize: number;
  
  /** Scan duration in milliseconds */
  scanDuration: number;
  
  /** Parser used for this file */
  parser: 'html' | 'css' | 'javascript' | 'typescript';
}

export interface ProjectScanResult {
  /** Project root directory */
  projectRoot: string;
  
  /** Individual file results */
  files: ScanResult[];
  
  /** Aggregated statistics */
  stats: ProjectStats;
  
  /** Configuration used for scan */
  config: BaselineConfig;
  
  /** Total scan duration */
  totalDuration: number;
  
  /** Timestamp of scan */
  timestamp: Date;
}

export interface ProjectStats {
  /** Total files scanned */
  totalFiles: number;
  
  /** Total features found */
  totalFeatures: number;
  
  /** Breakdown by status */
  statusBreakdown: {
    compliant: number;
    warning: number;
    error: number;
  };
  
  /** Breakdown by feature group */
  groupBreakdown: Record<string, number>;
  
  /** Most problematic files */
  topIssues: Array<{
    file: string;
    issueCount: number;
  }>;
  
  /** Baseline compliance percentage */
  complianceScore: number;
}

export interface BaselineConfig {
  /** Target Baseline level */
  target: 'baseline-2023' | 'baseline-2024' | 'baseline-2025' | 'widely-available' | 'newly-available';
  
  /** File patterns to include */
  include: string[];
  
  /** File patterns to exclude */
  exclude: string[];
  
  /** Rule severity levels */
  rules: {
    css: 'error' | 'warn' | 'info' | 'off';
    javascript: 'error' | 'warn' | 'info' | 'off';
    html: 'error' | 'warn' | 'info' | 'off';
    typescript: 'error' | 'warn' | 'info' | 'off';
  };
  
  /** Output formats */
  reporters: Array<'console' | 'json' | 'html' | 'junit' | 'github-annotation' | 'gitlab-codequality'>;
  
  /** Fail build on these severity levels */
  failOn: Array<'error' | 'warning'>;
  
  /** Custom feature overrides */
  overrides?: Record<string, {
    status?: BaselineStatus;
    severity?: 'error' | 'warn' | 'info' | 'off';
  }>;
  
  /** Ignore specific features */
  ignore: string[];
  
  /** Enable experimental features */
  experimental: boolean;
}

export interface CLIOptions {
  /** Configuration file path */
  config?: string;
  
  /** Files or patterns to scan */
  files?: string[];
  
  /** Output format */
  format?: 'console' | 'json' | 'html' | 'junit';
  
  /** Output file path */
  output?: string;
  
  /** Verbose logging */
  verbose?: boolean;
  
  /** Silent mode */
  silent?: boolean;
  
  /** Watch mode */
  watch?: boolean;
  
  /** Fix automatically fixable issues */
  fix?: boolean;
  
  /** Show only errors */
  errorsOnly?: boolean;
  
  /** Generate report */
  report?: boolean;
  
  /** Open HTML report in browser */
  open?: boolean;
}

export interface Reporter {
  /** Reporter name */
  name: string;
  
  /** Generate report */
  generate(results: ProjectScanResult, options?: any): Promise<string>;
}

export interface Parser {
  /** Parser name */
  name: string;
  
  /** File extensions this parser handles */
  extensions: string[];
  
  /** Parse file and extract features */
  parse(content: string, filePath: string): Promise<FeatureUsage[]>;
}

export interface WebFeature {
  /** Feature ID */
  id: string;
  
  /** Human readable name */
  name: string;
  
  /** Feature description */
  description: string;
  
  /** Feature group */
  group: string;
  
  /** Baseline status */
  baseline: BaselineStatus;
  
  /** Date when became newly available */
  baseline_low_date?: string;
  
  /** Date when became widely available */
  baseline_high_date?: string;
  
  /** Browser compatibility features */
  compat_features: string[];
  
  /** Status object with browser support */
  status: {
    baseline: BaselineStatus;
    support: Record<string, string>;
  };
}

export interface CIIntegration {
  /** Platform name */
  platform: 'github' | 'gitlab' | 'jenkins' | 'azure-devops' | 'circleci' | 'travis';
  
  /** Generate CI configuration */
  generateConfig(options: any): string;
  
  /** Generate action/plugin */
  generateAction?(options: any): string;
}

// UI Component Types
export interface UITheme {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    text: string;
    background: string;
    border: string;
  };
  
  fonts: {
    mono: string;
    sans: string;
  };
  
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export interface DashboardData {
  overview: {
    totalFiles: number;
    totalFeatures: number;
    complianceScore: number;
    lastScan: Date;
  };
  
  trends: Array<{
    date: Date;
    complianceScore: number;
    totalIssues: number;
  }>;
  
  topIssues: Array<{
    file: string;
    feature: string;
    severity: string;
    occurrences: number;
  }>;
  
  featureBreakdown: Array<{
    group: string;
    count: number;
    issues: number;
  }>;
}