# 🚀 Baseline Guard GitHub App

A powerful GitHub App that automatically checks web feature compliance in your repositories using the Baseline web features dataset.

## ✨ Features

- **Automatic PR Checks**: Runs compliance scans on every pull request
- **Detailed Reports**: Provides comprehensive reports with actionable insights
- **Multiple Targets**: Supports different baseline levels (widely-available, newly-available, baseline-2025)
- **Smart Filtering**: Focuses on security, performance, or accessibility issues
- **Rich Notifications**: Beautiful status checks with detailed summaries

## 🛠️ Installation

### Option 1: Install from GitHub Marketplace
1. Visit the [Baseline Guard GitHub App](https://github.com/apps/baseline-guard)
2. Click "Install" and select your repositories
3. Grant necessary permissions

### Option 2: Deploy Your Own Instance
1. Clone this repository
2. Set up environment variables
3. Deploy to your preferred platform
4. Register as a GitHub App

## 🔧 Configuration

Create a `.baseline-guard.yml` file in your repository root:

```yaml
# Baseline Guard Configuration
target: widely-available
filters:
  - security
  - performance
  - accessibility

# File patterns to scan
include:
  - "src/**/*.{html,css,js,ts}"
  - "public/**/*.{html,css,js}"

# File patterns to exclude
exclude:
  - "**/node_modules/**"
  - "**/dist/**"
  - "**/*.min.{js,css}"

# Reporting options
reports:
  format: html
  include_suggestions: true
  show_compliant_features: false

# PR Check Settings
pr_checks:
  block_on_errors: true
  comment_on_issues: true
  update_status: true
```

## 🚀 Usage

### Automatic Checks
The app automatically runs on:
- Pull requests
- Pushes to main/master branch
- Manual triggers via `/baseline-guard` comment

### Manual Triggers
Comment on any PR or issue:
- `/baseline-guard scan` - Run full compliance scan
- `/baseline-guard scan --target newly-available` - Scan with specific target
- `/baseline-guard report` - Generate detailed report
- `/baseline-guard help` - Show available commands

### Status Checks
The app provides rich status checks showing:
- Overall compliance score
- Number of errors/warnings
- Breakdown by file type
- Links to detailed reports

## 📊 Reports

### PR Comments
Automatically posts detailed comments on PRs with:
- Compliance summary
- File-by-file breakdown
- Actionable recommendations
- Links to documentation

### Check Runs
Creates GitHub check runs with:
- Pass/fail status
- Detailed annotations on specific lines
- Rich summary with charts and graphs
- Download links for full reports

### Web Dashboard
Access the web dashboard at `https://your-app.herokuapp.com/dashboard` to view:
- Historical compliance trends
- Repository comparisons
- Team performance metrics
- Detailed analytics

## 🔒 Permissions

The app requires these GitHub permissions:
- **Contents**: Read repository files
- **Pull requests**: Comment and update status
- **Checks**: Create check runs
- **Issues**: Read and comment (for manual triggers)
- **Metadata**: Read repository metadata

## 🌟 Examples

### Successful Check
```
✅ Baseline Guard - Compliance Check Passed
🛡️ Compliance Score: 95%
📋 0 errors, 2 warnings found
🔍 Scanned 24 files across 3 languages
```

### Failed Check with Details
```
❌ Baseline Guard - Compliance Issues Found
🛡️ Compliance Score: 72%
📋 3 errors, 8 warnings found

Critical Issues:
• main.js:45 - document.write() usage affects performance
• style.css:123 - -webkit-appearance not widely supported
• index.html:67 - <font> element is deprecated

View full report: https://your-app.herokuapp.com/reports/abc123
```

## 🔧 Development

### Local Setup
```bash
# Clone the repository
git clone https://github.com/baseline-guard/github-app
cd github-app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your GitHub App credentials

# Start development server
npm run dev
```

### Environment Variables
```bash
# GitHub App Configuration
GITHUB_APP_ID=your_app_id
GITHUB_PRIVATE_KEY=your_private_key
GITHUB_WEBHOOK_SECRET=your_webhook_secret

# Database (optional - uses in-memory by default)
DATABASE_URL=postgres://user:pass@host:port/db

# Baseline Guard CLI
BASELINE_GUARD_VERSION=latest
```

### Testing
```bash
# Run tests
npm test

# Run integration tests
npm run test:integration

# Test webhook locally
npm run test:webhook
```

## 📚 API Reference

### Webhook Events
The app responds to these GitHub webhook events:
- `pull_request` (opened, synchronize, reopened)
- `push` (to default branch)
- `issue_comment` (for manual triggers)
- `installation` (app installation/uninstallation)

### Manual API Endpoints
- `POST /api/scan` - Trigger manual scan
- `GET /api/reports/:id` - Retrieve scan report
- `GET /api/status/:owner/:repo` - Get repository status
- `GET /dashboard` - Web dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📖 [Documentation](https://baseline-guard.dev/docs)
- 💬 [Discord Community](https://discord.gg/baseline-guard)
- 🐛 [Issue Tracker](https://github.com/baseline-guard/github-app/issues)
- 📧 [Email Support](mailto:support@baseline-guard.dev)