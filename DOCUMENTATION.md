# 🛡️ Baseline Guard - Complete Documentation

## Table of Contents

1. [Overview](#overview)
2. [Quick Start](#quick-start)
3. [Installation](#installation)
4. [CLI Usage](#cli-usage)
5. [Web Dashboard](#web-dashboard)
6. [CI/CD Integration](#cicd-integration)
7. [VS Code Extension](#vs-code-extension)
8. [GitHub App](#github-app)
9. [Configuration](#configuration)
10. [API Reference](#api-reference)
11. [Development](#development)
12. [Contributing](#contributing)

## Overview

**Baseline Guard** is a comprehensive Universal CI/CD integration tool for checking web feature compliance using the Baseline web features dataset. Built for the Baseline Tooling Hackathon 2025, it provides automated compliance checking across multiple platforms and development environments.

### 🎯 Key Features

- **Universal CLI Tool**: Cross-platform command-line interface
- **Interactive Web Dashboard**: Beautiful analytics and reporting
- **CI/CD Integration**: Templates for GitHub Actions, GitLab CI, Jenkins, Azure DevOps, CircleCI
- **VS Code Extension**: Real-time compliance checking in your IDE
- **GitHub App**: Automated PR checks and status updates
- **Multi-language Support**: HTML, CSS, JavaScript, TypeScript
- **Flexible Targets**: widely-available, newly-available, baseline-2025
- **Rich Reporting**: Console, JSON, HTML, JUnit formats

### 🏆 Hackathon Submission

This project is submitted to the **Baseline Tooling Hackathon 2025** with the following highlights:
- **Innovation**: First universal CLI tool for Baseline compliance
- **Usefulness**: Complete ecosystem of tools for developers and teams
- **Quality**: Production-ready with comprehensive testing and documentation

## Quick Start

### 1. Install CLI
```bash
npm install -g baseline-guard
```

### 2. Run Your First Scan
```bash
# Scan current directory
baseline-guard scan

# Scan with specific target
baseline-guard scan --target newly-available

# Generate HTML report
baseline-guard scan --format html --output report.html
```

### 3. Launch Web Dashboard
```bash
baseline-guard dashboard
```

### 4. Install VS Code Extension
1. Open VS Code
2. Search for "Baseline Guard" in extensions
3. Install and start scanning automatically

## Installation

### Prerequisites
- Node.js 18+ 
- npm 9+
- Git (for CI/CD templates)

### Global Installation
```bash
npm install -g baseline-guard
```

### Local Project Installation
```bash
npm install --save-dev baseline-guard
```

### Development Installation
```bash
git clone https://github.com/baseline-guard/baseline-guard
cd baseline-guard
npm install
npm run build
npm link
```

## CLI Usage

### Basic Commands

#### Scan Command
```bash
# Basic scan
baseline-guard scan

# Specify target level
baseline-guard scan --target widely-available
baseline-guard scan --target newly-available  
baseline-guard scan --target baseline-2025

# Filter by category
baseline-guard scan --filter security
baseline-guard scan --filter performance
baseline-guard scan --filter accessibility

# Output formats
baseline-guard scan --format console    # Default
baseline-guard scan --format json       # Machine readable
baseline-guard scan --format html       # Rich report
baseline-guard scan --format junit      # CI/CD integration

# Save output
baseline-guard scan --output results.json
baseline-guard scan --format html --output report.html
```

#### Statistics Command
```bash
# Show compliance statistics
baseline-guard stats

# Detailed breakdown
baseline-guard stats --detailed

# Export statistics
baseline-guard stats --format json --output stats.json
```

#### Dashboard Command
```bash
# Launch web dashboard
baseline-guard dashboard

# Custom port
baseline-guard dashboard --port 8080

# Production mode
baseline-guard dashboard --env production
```

#### Configuration Commands
```bash
# Initialize configuration
baseline-guard init

# Validate configuration
baseline-guard validate

# Show current configuration
baseline-guard config
```

### Advanced Usage

#### Custom Configuration
```bash
# Use custom config file
baseline-guard scan --config ./custom-baseline.config.json

# Override specific settings
baseline-guard scan --target newly-available --exclude "**/*.min.js"
```

#### Batch Processing
```bash
# Scan multiple directories
baseline-guard scan src/ public/ assets/

# Scan with glob patterns
baseline-guard scan "**/*.{html,css,js}"
```

#### CI/CD Mode
```bash
# Exit with error code on issues
baseline-guard scan --strict

# Quiet mode for CI
baseline-guard scan --quiet

# Progress reporting
baseline-guard scan --progress
```

### Exit Codes
- `0`: Success, no compliance issues
- `1`: Compliance warnings found
- `2`: Compliance errors found
- `3`: Tool error or invalid usage

## Web Dashboard

### Features
- **Real-time Statistics**: Live compliance metrics
- **Interactive Charts**: Trend analysis and breakdowns  
- **Issue Management**: Detailed issue tracking
- **Export Options**: PDF, CSV, JSON exports
- **Responsive Design**: Works on all devices

### Launching Dashboard
```bash
# Default (http://localhost:3000)
baseline-guard dashboard

# Custom port
baseline-guard dashboard --port 8080

# Open browser automatically
baseline-guard dashboard --open

# Production mode
baseline-guard dashboard --env production --host 0.0.0.0
```

### Dashboard Sections

#### Overview
- Compliance score gauge
- Issue count summaries
- Recent scan history
- Quick action buttons

#### Analytics
- Compliance trends over time
- File type breakdown
- Category analysis
- Performance metrics

#### Issues
- Detailed issue listings
- Filtering and sorting
- File navigation
- Resolution suggestions

#### Reports
- Generate custom reports
- Schedule automated reports
- Export in multiple formats
- Share with team members

## CI/CD Integration

Baseline Guard provides comprehensive CI/CD integration templates for all major platforms.

### GitHub Actions

#### Template Location
```
templates/ci-cd/github-actions.yml
```

#### Features
- Matrix strategy for multiple Node.js versions
- Artifact uploads and downloads
- PR commenting with results
- JUnit test reporting
- Conditional execution

#### Usage
```yaml
# Copy template to .github/workflows/baseline-guard.yml
name: Baseline Guard
on: [push, pull_request]

jobs:
  baseline-compliance:
    uses: ./templates/ci-cd/github-actions.yml
    with:
      target: widely-available
      generate-reports: true
```

### GitLab CI

#### Template Location
```
templates/ci-cd/gitlab-ci.yml
```

#### Features
- Multi-stage pipeline
- Code quality integration
- GitLab Pages deployment
- Caching optimization
- Security scanning

#### Usage
```yaml
# Include in .gitlab-ci.yml
include:
  - local: 'templates/ci-cd/gitlab-ci.yml'

variables:
  BASELINE_TARGET: widely-available
  GENERATE_REPORTS: "true"
```

### Jenkins

#### Template Location
```
templates/ci-cd/Jenkinsfile
```

#### Features
- Declarative pipeline syntax
- Parallel execution
- Email notifications
- Artifact management
- Parameter support

#### Usage
```groovy
// Copy Jenkinsfile to repository root
pipeline {
    agent any
    parameters {
        choice(name: 'BASELINE_TARGET', choices: ['widely-available', 'newly-available'])
    }
    // ... rest of pipeline
}
```

### Azure DevOps

#### Template Location
```
templates/ci-cd/azure-pipelines.yml
```

#### Features
- Multi-stage YAML pipelines
- Test result publishing
- Azure Artifacts integration
- Scheduled triggers
- Variable groups

#### Usage
```yaml
# Use in azure-pipelines.yml
trigger:
  - main

variables:
  - template: templates/ci-cd/azure-pipelines.yml
```

### CircleCI

#### Template Location
```
templates/ci-cd/circle-ci.yml
```

#### Features
- Workflow orchestration
- Orb integration
- Slack notifications
- Parallel job execution
- Caching strategies

#### Usage
```yaml
# Copy to .circleci/config.yml
version: 2.1
workflows:
  baseline-guard-ci:
    jobs:
      - setup
      - baseline-scan
```

## VS Code Extension

### Installation
1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search "Baseline Guard"
4. Click Install

### Features
- **Real-time Scanning**: Automatic compliance checking on file save
- **Inline Diagnostics**: Visual indicators for compliance issues
- **Tree View**: Organized compliance overview
- **Commands**: Scan workspace, current file, generate reports
- **Configuration**: Customizable settings and targets

### Commands
- `Baseline Guard: Scan Workspace` - Full workspace scan
- `Baseline Guard: Scan Current File` - Scan active file
- `Baseline Guard: Show Report` - Open detailed report
- `Baseline Guard: Configure` - Open settings
- `Baseline Guard: Clear Diagnostics` - Clear all issues

### Settings
```json
{
  "baseline-guard.enabled": true,
  "baseline-guard.target": "widely-available",
  "baseline-guard.autoScan": true,
  "baseline-guard.showInlineDecorations": true,
  "baseline-guard.severity": "warning",
  "baseline-guard.excludePatterns": [
    "**/node_modules/**",
    "**/dist/**"
  ]
}
```

## GitHub App

### Installation
1. Visit [GitHub Marketplace](https://github.com/apps/baseline-guard)
2. Click "Install" 
3. Select repositories
4. Grant permissions

### Features
- **Automatic PR Checks**: Compliance scans on every pull request
- **Status Updates**: Rich check runs with detailed results
- **PR Comments**: Actionable feedback on compliance issues
- **Manual Triggers**: Comment commands for on-demand scans
- **Web Dashboard**: Historical analytics and trends

### Commands
Comment on PRs or issues:
- `/baseline-guard scan` - Full compliance scan
- `/baseline-guard scan --target newly-available` - Specific target
- `/baseline-guard report` - Generate detailed report
- `/baseline-guard help` - Show available commands

### Configuration
Create `.baseline-guard.yml` in repository root:
```yaml
target: widely-available
filters:
  - security
  - performance

include:
  - "src/**/*.{html,css,js,ts}"
  
exclude:
  - "**/node_modules/**"
  - "**/*.min.{js,css}"

reports:
  format: html
  include_suggestions: true

pr_checks:
  block_on_errors: true
  comment_on_issues: true
```

## Configuration

### Configuration File
Create `baseline.config.json` in your project root:

```json
{
  "target": "widely-available",
  "include": [
    "src/**/*.html",
    "src/**/*.css", 
    "src/**/*.js",
    "src/**/*.ts"
  ],
  "exclude": [
    "**/node_modules/**",
    "**/dist/**",
    "**/*.min.js",
    "**/*.min.css"
  ],
  "filters": [
    "security",
    "performance"
  ],
  "output": {
    "format": "console",
    "file": null,
    "verbose": false
  },
  "thresholds": {
    "error": 0,
    "warning": 10
  },
  "customRules": [
    {
      "name": "no-document-write",
      "pattern": "document\\.write\\(",
      "message": "document.write() is deprecated",
      "severity": "error"
    }
  ]
}
```

### Environment Variables
```bash
# Default target level
BASELINE_TARGET=widely-available

# Output format
BASELINE_FORMAT=console

# Enable debug logging
BASELINE_DEBUG=true

# CI mode
BASELINE_CI=true
```

### Command Line Options
All configuration options can be overridden via CLI:
```bash
baseline-guard scan \
  --target newly-available \
  --include "**/*.html" \
  --exclude "**/test/**" \
  --format json \
  --output results.json \
  --verbose
```

## API Reference

### CLI API

#### BaselineGuard Class
```typescript
import { BaselineGuard } from 'baseline-guard';

const guard = new BaselineGuard({
  target: 'widely-available',
  include: ['**/*.html', '**/*.css'],
  exclude: ['**/node_modules/**']
});

const results = await guard.scan();
console.log(results.stats.complianceScore);
```

#### Scanner Methods
```typescript
// Scan files
const results = await guard.scan();

// Scan specific files
const results = await guard.scanFiles(['index.html', 'style.css']);

// Get statistics
const stats = await guard.getStatistics();

// Generate report
const report = await guard.generateReport('html');
```

### Web API

#### REST Endpoints
```
GET  /api/scan/:id          - Get scan results
POST /api/scan              - Trigger new scan  
GET  /api/stats             - Get statistics
GET  /api/reports/:id       - Get report
POST /api/reports           - Generate report
GET  /api/config            - Get configuration
PUT  /api/config            - Update configuration
```

#### WebSocket Events
```javascript
// Connect to WebSocket
const ws = new WebSocket('ws://localhost:3000/ws');

// Listen for scan updates
ws.on('scan:progress', (data) => {
  console.log(`Scan progress: ${data.percentage}%`);
});

ws.on('scan:complete', (results) => {
  console.log('Scan completed:', results);
});
```

### GitHub App API

#### Webhook Events
- `pull_request` - PR opened/updated
- `push` - Code pushed
- `issue_comment` - Manual trigger
- `installation` - App installed

#### Status Checks
```javascript
// Create check run
await context.octokit.checks.create({
  owner,
  repo,
  name: 'Baseline Guard',
  head_sha: sha,
  status: 'completed',
  conclusion: 'success',
  output: {
    title: 'Compliance Check Passed',
    summary: 'All files comply with Baseline standards'
  }
});
```

## Development

### Setup Development Environment
```bash
# Clone repository
git clone https://github.com/baseline-guard/baseline-guard
cd baseline-guard

# Install dependencies
npm install

# Build project
npm run build

# Run tests
npm test

# Start development server
npm run dev
```

### Project Structure
```
baseline-guard/
├── src/                    # Core source code
│   ├── cli/               # CLI implementation
│   ├── scanner/           # Baseline scanning engine
│   ├── parsers/           # Language parsers
│   ├── reporters/         # Output formatters
│   └── utils/             # Utility functions
├── web/                   # Web dashboard
│   ├── dashboard/         # Frontend assets
│   └── server/           # Backend API
├── extensions/            # IDE extensions
│   ├── vscode/           # VS Code extension
│   └── jetbrains/        # JetBrains plugin
├── integrations/          # Platform integrations
│   ├── github-app/       # GitHub App
│   └── slack-bot/        # Slack integration
├── templates/             # CI/CD templates
│   └── ci-cd/            # Platform templates
├── tests/                 # Test suites
├── docs/                  # Documentation
└── examples/             # Usage examples
```

### Testing
```bash
# Run all tests
npm test

# Run specific test suites
npm run test:unit
npm run test:integration
npm run test:e2e

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Building
```bash
# Build for production
npm run build

# Build for development
npm run build:dev

# Build web dashboard
npm run build:web

# Build VS Code extension
npm run build:vscode
```

### Contributing

#### Getting Started
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Make changes and add tests
4. Commit changes: `git commit -m 'Add amazing feature'`
5. Push to branch: `git push origin feature/amazing-feature`
6. Open Pull Request

#### Guidelines
- Follow TypeScript best practices
- Add tests for new features
- Update documentation
- Follow conventional commit format
- Ensure CI passes

#### Code Style
```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type check
npm run type-check
```

### Release Process
```bash
# Bump version
npm version patch|minor|major

# Build release
npm run build

# Publish to npm
npm publish

# Create GitHub release
gh release create v1.0.0 --generate-notes
```

## Support

### Documentation
- 📖 [Full Documentation](https://baseline-guard.dev/docs)
- 🎥 [Video Tutorials](https://baseline-guard.dev/tutorials)
- 📝 [API Reference](https://baseline-guard.dev/api)

### Community
- 💬 [Discord Server](https://discord.gg/baseline-guard)
- 🐛 [Issue Tracker](https://github.com/baseline-guard/baseline-guard/issues)
- 💡 [Feature Requests](https://github.com/baseline-guard/baseline-guard/discussions)

### Professional Support
- 📧 [Email Support](mailto:support@baseline-guard.dev)
- 🎯 [Consulting Services](https://baseline-guard.dev/consulting)
- 🏢 [Enterprise Plans](https://baseline-guard.dev/enterprise)

---

**🏆 Baseline Tooling Hackathon 2025 Submission**

This comprehensive tool suite represents our submission to the Baseline Tooling Hackathon 2025, demonstrating innovation in web standards compliance tooling and providing practical value to the developer community.

**License**: MIT | **Version**: 1.0.0 | **Status**: Production Ready