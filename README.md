# 🛡️ Baseline Guard

**Universal CI/CD integration tool for Baseline web feature compliance checking**

> 🏆 **Built for Baseline Tooling Hackathon 2025** - Submission by Team Baseline Guard

## ✨ Features

- 🔍 **Multi-language scanning** - CSS, JavaScript, TypeScript, HTML support
- 🎨 **Beautiful terminal UI** - Rich colors, tables, progress indicators
- 📊 **Comprehensive reporting** - HTML, JSON, JUnit XML outputs
- ⚡ **Lightning fast** - Optimized parsers with caching
- 🔧 **CI/CD ready** - GitHub Actions, GitLab CI, Jenkins integration
- 🎯 **Flexible targets** - Widely available, newly available, yearly snapshots
- 📈 **Analytics dashboard** - Compliance trends and insights

## 🚀 Quick Start

### Installation

```bash
npm install -g baseline-guard
```

### Initialize your project

```bash
baseline-guard init
```

### Run your first scan

```bash
baseline-guard scan
```

### Generate beautiful HTML report

```bash
baseline-guard scan --format html --open
```

## 📋 Commands

### Core Commands

- `baseline-guard scan [files...]` - 🔍 Scan files for Baseline compliance
- `baseline-guard init` - 🚀 Initialize Baseline Guard configuration
- `baseline-guard report` - 📊 Generate detailed compliance reports
- `baseline-guard stats` - 📈 Show Baseline statistics and insights

### Utility Commands

- `baseline-guard lookup <feature>` - 🔎 Look up information about a specific feature
- `baseline-guard list` - 📋 List available features
- `baseline-guard watch [files...]` - 👀 Watch files for changes (Coming Soon)
- `baseline-guard ci` - 🔧 Generate CI/CD integration configurations

## ⚙️ Configuration

Create a `baseline.config.json` file:

```json
{
  "target": "widely-available",
  "include": [
    "**/*.{html,css,js,ts,jsx,tsx}"
  ],
  "exclude": [
    "node_modules/**",
    "dist/**"
  ],
  "rules": {
    "css": "error",
    "javascript": "error",
    "html": "error",
    "typescript": "error"
  },
  "reporters": ["console", "html"],
  "failOn": ["error"],
  "experimental": false
}
```

### Baseline Targets

- `widely-available` - Features with wide browser support (recommended)
- `newly-available` - Recently stabilized features
- `baseline-2025` - Latest yearly snapshot
- `baseline-2024` - Previous yearly snapshot
- `baseline-2023` - Conservative yearly snapshot

## 🎨 Output Formats

### Console Output
Beautiful terminal UI with colors, tables, and progress indicators.

### HTML Report
Interactive web dashboard with:
- Compliance score visualization
- Feature breakdown charts
- File-by-file analysis
- Detailed recommendations

### JSON/JUnit
Machine-readable formats for CI/CD integration.

## 🔧 CI/CD Integration

### GitHub Actions

```yaml
name: Baseline Guard
on: [push, pull_request]
jobs:
  baseline:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm install -g baseline-guard
      - run: baseline-guard scan --format junit --output baseline-results.xml
      - uses: dorny/test-reporter@v1
        if: always()
        with:
          name: Baseline Guard Results
          path: baseline-results.xml
          reporter: java-junit
```

### GitLab CI

```yaml
baseline_check:
  stage: test
  script:
    - npm install -g baseline-guard
    - baseline-guard scan --format gitlab-codequality --output gl-code-quality-report.json
  artifacts:
    reports:
      codequality: gl-code-quality-report.json
```

## 🌟 Examples

### Scan specific files
```bash
baseline-guard scan src/components/*.tsx
```

### Generate comprehensive report
```bash
baseline-guard scan --format html --output compliance-report.html --open
```

### Check only critical issues
```bash
baseline-guard scan --errors-only
```

### Lookup a specific feature
```bash
baseline-guard lookup "container-queries"
```

### Show project statistics
```bash
baseline-guard stats
```

## 🏗️ Architecture

Baseline Guard uses sophisticated AST parsing to analyze:

- **CSS**: CSS-tree parser for properties, selectors, at-rules
- **JavaScript/TypeScript**: Babel parser for modern JS features and APIs
- **HTML**: Fast HTML parser for elements, attributes, and APIs

Features are cross-referenced with the official `web-features` dataset to provide accurate Baseline status information.

## 📊 Reporting

### Console
- Rich terminal output with colors and tables
- Progress indicators and spinners
- Detailed error explanations
- Actionable recommendations

### HTML Dashboard
- Interactive compliance dashboard
- Feature breakdown charts
- File-by-file analysis
- Trend visualization
- Export capabilities

### CI/CD Formats
- JUnit XML for test reporting
- GitHub Annotations
- GitLab Code Quality reports
- JSON for custom integrations

## 🎯 Use Cases

- **Pre-commit hooks** - Catch compatibility issues early
- **CI/CD pipelines** - Automated compliance checking
- **Code reviews** - Ensure feature compatibility
- **Migration planning** - Identify features to update
- **Documentation** - Generate compatibility reports

## 🤝 Contributing

Built for the Baseline Tooling Hackathon 2025! 

### Development Setup

```bash
git clone https://github.com/baseline-guard/baseline-guard
cd baseline-guard
npm install
npm run dev
```

### Testing

```bash
npm test
npm run test:ci
```

## 📚 Resources

- [Baseline Documentation](https://web.dev/baseline/)
- [Web Features Dataset](https://github.com/web-platform-dx/web-features)
- [Browser Compatibility Data](https://github.com/mdn/browser-compat-data)

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🏆 Hackathon Submission

This project was created for the **Baseline Tooling Hackathon 2025** with the goal of making Baseline adoption easier through excellent developer experience and comprehensive CI/CD integration.

### Innovation Highlights

- **Universal CI/CD Integration** - Works with any CI/CD platform
- **Premium UI/UX** - Beautiful terminal and web interfaces
- **Comprehensive Coverage** - CSS, JS, TS, HTML support
- **Production Ready** - Optimized, tested, and reliable
- **Developer Focused** - Built by developers, for developers

---

Made with ❤️ for the web platform community