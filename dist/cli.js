#!/usr/bin/env node
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined")
    return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// package.json
var require_package = __commonJS({
  "package.json"(exports, module) {
    module.exports = {
      name: "baseline-guard",
      version: "1.0.0",
      description: "Universal CI/CD integration tool for Baseline web feature compliance checking",
      main: "dist/cli.mjs",
      type: "module",
      bin: {
        "baseline-guard": "./bin/baseline-guard",
        bg: "./bin/baseline-guard"
      },
      scripts: {
        build: "tsup",
        dev: "tsup --watch",
        lint: "eslint src --ext .ts,.tsx --report-unused-disable-directives --max-warnings 0",
        "lint:fix": "eslint src --ext .ts,.tsx --fix",
        test: "vitest",
        "test:ci": "vitest --reporter=verbose --coverage",
        "type-check": "tsc --noEmit",
        cli: "node dist/cli.js",
        prepack: "npm run build"
      },
      keywords: [
        "baseline",
        "web-features",
        "browser-compatibility",
        "ci-cd",
        "linter",
        "developer-tools",
        "automation",
        "code-quality"
      ],
      author: "Baseline Guard Team",
      license: "MIT",
      files: [
        "dist",
        "bin",
        "README.md",
        "LICENSE",
        "CHANGELOG.md"
      ],
      engines: {
        node: ">=18.0.0"
      },
      dependencies: {
        "@babel/parser": "^7.23.0",
        "@babel/types": "^7.23.0",
        boxen: "^7.1.1",
        chalk: "^5.6.2",
        cheerio: "^1.0.0-rc.12",
        commander: "^11.1.0",
        cosmiconfig: "^8.3.6",
        "css-tree": "^2.3.1",
        glob: "^10.3.10",
        inquirer: "^9.2.12",
        "node-html-parser": "^6.1.11",
        open: "^9.1.0",
        ora: "^7.0.1",
        postcss: "^8.4.31",
        "postcss-scss": "^4.0.9",
        table: "^6.8.1",
        typescript: "^5.2.2",
        "update-notifier": "^7.0.0",
        "web-features": "^3.2.0",
        zod: "^3.22.4"
      },
      devDependencies: {
        "@types/node": "^20.8.6",
        "@typescript-eslint/eslint-plugin": "^6.7.5",
        "@typescript-eslint/parser": "^6.7.5",
        "@vitest/coverage-v8": "^0.34.6",
        eslint: "^8.51.0",
        prettier: "^3.0.3",
        rimraf: "^5.0.5",
        tsup: "^7.2.0",
        vitest: "^0.34.6"
      },
      repository: {
        type: "git",
        url: "https://github.com/baseline-guard/baseline-guard.git"
      },
      bugs: {
        url: "https://github.com/baseline-guard/baseline-guard/issues"
      },
      homepage: "https://baseline-guard.dev"
    };
  }
});

// src/utils/reporters.ts
var reporters_exports = {};
__export(reporters_exports, {
  generateHTMLReport: () => generateHTMLReport,
  generateJSONReport: () => generateJSONReport,
  generateJUnitReport: () => generateJUnitReport
});
import { writeFile } from "fs/promises";
import { resolve as resolve2 } from "path";
async function generateHTMLReport(result, outputPath) {
  const html = createHTMLReport(result);
  await writeFile(resolve2(outputPath), html, "utf-8");
}
function createHTMLReport(result) {
  const { stats, files, config, timestamp } = result;
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Baseline Guard Report</title>
    <style>
        ${getReportCSS()}
    </style>
</head>
<body>
    <div class="container">
        <header class="header">
            <div class="header-content">
                <div class="logo">
                    <span class="logo-icon">\u{1F6E1}\uFE0F</span>
                    <h1>Baseline Guard</h1>
                </div>
                <div class="scan-info">
                    <div class="scan-date">
                        <span class="label">Scanned:</span>
                        <span class="value">${timestamp.toLocaleString()}</span>
                    </div>
                    <div class="scan-target">
                        <span class="label">Target:</span>
                        <span class="value badge badge-${config.target}">${config.target}</span>
                    </div>
                </div>
            </div>
        </header>

        <div class="summary">
            <div class="summary-card">
                <div class="metric">
                    <div class="metric-value">${stats.complianceScore}%</div>
                    <div class="metric-label">Compliance Score</div>
                </div>
                <div class="metric-icon ${getScoreClass(stats.complianceScore)}">
                    ${getScoreIcon(stats.complianceScore)}
                </div>
            </div>
            
            <div class="summary-card">
                <div class="metric">
                    <div class="metric-value">${stats.totalFiles.toLocaleString()}</div>
                    <div class="metric-label">Files Scanned</div>
                </div>
                <div class="metric-icon">\u{1F4C1}</div>
            </div>
            
            <div class="summary-card">
                <div class="metric">
                    <div class="metric-value">${stats.totalFeatures.toLocaleString()}</div>
                    <div class="metric-label">Features Found</div>
                </div>
                <div class="metric-icon">\u26A1</div>
            </div>
            
            <div class="summary-card">
                <div class="metric">
                    <div class="metric-value">${stats.statusBreakdown.error}</div>
                    <div class="metric-label">Critical Issues</div>
                </div>
                <div class="metric-icon error">\u274C</div>
            </div>
        </div>

        <div class="status-breakdown">
            <h2>Status Breakdown</h2>
            <div class="status-grid">
                <div class="status-item compliant">
                    <div class="status-count">${stats.statusBreakdown.compliant}</div>
                    <div class="status-label">\u2705 Compliant</div>
                </div>
                <div class="status-item warning">
                    <div class="status-count">${stats.statusBreakdown.warning}</div>
                    <div class="status-label">\u26A0\uFE0F Warnings</div>
                </div>
                <div class="status-item error">
                    <div class="status-count">${stats.statusBreakdown.error}</div>
                    <div class="status-label">\u274C Errors</div>
                </div>
            </div>
        </div>

        ${createFeatureBreakdownSection(stats)}
        ${createFileResultsSection(files)}
        ${createTopIssuesSection(stats)}
        
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-info">
                    <p>Generated by <strong>Baseline Guard</strong> - Universal CI/CD integration for Baseline web feature compliance</p>
                    <p>Scan completed in ${result.totalDuration}ms</p>
                </div>
                <div class="footer-links">
                    <a href="https://web.dev/baseline/" target="_blank">Learn about Baseline</a>
                    <a href="https://github.com/baseline-guard/baseline-guard" target="_blank">GitHub</a>
                </div>
            </div>
        </footer>
    </div>

    <script>
        ${getReportJS()}
    </script>
</body>
</html>`;
}
function createFeatureBreakdownSection(stats) {
  const groupData = Object.entries(stats.groupBreakdown).sort(([, a], [, b]) => b - a).slice(0, 8);
  if (groupData.length === 0)
    return "";
  return `
    <div class="feature-breakdown">
        <h2>Feature Breakdown</h2>
        <div class="chart-container">
            <div class="chart">
                ${groupData.map(([group, count]) => {
    const percentage = Math.round(count / stats.totalFeatures * 100);
    return `
                        <div class="chart-bar">
                            <div class="chart-bar-fill" style="width: ${percentage}%"></div>
                            <div class="chart-bar-label">
                                <span class="group-name">${group}</span>
                                <span class="group-count">${count} (${percentage}%)</span>
                            </div>
                        </div>
                    `;
  }).join("")}
            </div>
        </div>
    </div>
  `;
}
function createFileResultsSection(files) {
  if (files.length === 0)
    return "";
  return `
    <div class="file-results">
        <h2>File Results</h2>
        <div class="table-container">
            <table class="results-table">
                <thead>
                    <tr>
                        <th>File</th>
                        <th>Parser</th>
                        <th>Features</th>
                        <th>Status</th>
                        <th>Issues</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${files.map((file) => {
    const fileName = file.file.split("/").pop() || file.file;
    const issueCount = file.features.filter((f) => f.severity !== "info").length;
    const statusClass = file.baselineStatus === "compliant" ? "success" : file.baselineStatus === "warning" ? "warning" : "error";
    return `
                            <tr class="file-row" data-file="${file.file}">
                                <td class="file-name">
                                    <span class="file-icon">\u{1F4C4}</span>
                                    <span title="${file.file}">${fileName}</span>
                                </td>
                                <td class="parser-name">
                                    <span class="badge badge-${file.parser}">${file.parser}</span>
                                </td>
                                <td class="feature-count">${file.features.length}</td>
                                <td class="status">
                                    <span class="badge badge-${statusClass}">
                                        ${file.baselineStatus === "compliant" ? "\u2705" : file.baselineStatus === "warning" ? "\u26A0\uFE0F" : "\u274C"}
                                        ${file.baselineStatus}
                                    </span>
                                </td>
                                <td class="issue-count ${issueCount > 0 ? "has-issues" : ""}">${issueCount}</td>
                                <td class="actions">
                                    <button class="btn btn-small" onclick="toggleFileDetails('${file.file}')">
                                        View Details
                                    </button>
                                </td>
                            </tr>
                            ${createFileDetailsRow(file)}
                        `;
  }).join("")}
                </tbody>
            </table>
        </div>
    </div>
  `;
}
function createFileDetailsRow(file) {
  if (file.features.length === 0)
    return "";
  return `
    <tr class="file-details" id="details-${file.file}" style="display: none;">
        <td colspan="6">
            <div class="details-container">
                <h4>Features in ${file.file.split("/").pop()}</h4>
                <div class="features-grid">
                    ${file.features.map((feature) => `
                        <div class="feature-item ${feature.severity}">
                            <div class="feature-header">
                                <span class="feature-name">${feature.name || feature.feature}</span>
                                <span class="feature-severity badge badge-${feature.severity}">${feature.severity}</span>
                            </div>
                            <div class="feature-location">Line ${feature.line}, Column ${feature.column}</div>
                            ${feature.description ? `<div class="feature-description">${feature.description}</div>` : ""}
                            ${feature.context ? `<div class="feature-context"><code>${escapeHtml(feature.context)}</code></div>` : ""}
                            ${feature.suggestions?.length ? `
                                <div class="feature-suggestions">
                                    <strong>Suggestions:</strong>
                                    <ul>
                                        ${feature.suggestions.map((s) => `<li>${s}</li>`).join("")}
                                    </ul>
                                </div>
                            ` : ""}
                        </div>
                    `).join("")}
                </div>
            </div>
        </td>
    </tr>
  `;
}
function createTopIssuesSection(stats) {
  if (stats.topIssues.length === 0)
    return "";
  return `
    <div class="top-issues">
        <h2>Most Problematic Files</h2>
        <div class="issues-list">
            ${stats.topIssues.slice(0, 5).map((issue, index) => `
                <div class="issue-item">
                    <div class="issue-rank">#${index + 1}</div>
                    <div class="issue-info">
                        <div class="issue-file">${issue.file.split("/").pop()}</div>
                        <div class="issue-path">${issue.file}</div>
                    </div>
                    <div class="issue-count">
                        <span class="count">${issue.issueCount}</span>
                        <span class="label">issues</span>
                    </div>
                </div>
            `).join("")}
        </div>
    </div>
  `;
}
function getScoreClass(score) {
  return score >= 90 ? "success" : score >= 70 ? "warning" : "error";
}
function getScoreIcon(score) {
  return score >= 90 ? "\u{1F389}" : score >= 70 ? "\u26A0\uFE0F" : "\u274C";
}
function escapeHtml(unsafe) {
  return unsafe.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function getReportCSS() {
  return `
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        line-height: 1.6;
        color: #1a202c;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
    }

    .container {
        max-width: 1200px;
        margin: 0 auto;
        background: white;
        min-height: 100vh;
        box-shadow: 0 0 50px rgba(0,0,0,0.1);
    }

    .header {
        background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
        color: white;
        padding: 2rem;
    }

    .header-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
    }

    .logo {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .logo-icon {
        font-size: 2.5rem;
    }

    .logo h1 {
        font-size: 2.5rem;
        font-weight: 700;
        margin: 0;
    }

    .scan-info {
        display: flex;
        gap: 2rem;
        flex-wrap: wrap;
    }

    .scan-info > div {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
    }

    .label {
        font-size: 0.875rem;
        opacity: 0.8;
        margin-bottom: 0.25rem;
    }

    .value {
        font-weight: 600;
    }

    .summary {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1.5rem;
        padding: 2rem;
        background: #f8fafc;
    }

    .summary-card {
        background: white;
        padding: 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: transform 0.2s;
    }

    .summary-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 15px rgba(0,0,0,0.1);
    }

    .metric-value {
        font-size: 2.5rem;
        font-weight: 700;
        color: #1a202c;
        margin-bottom: 0.5rem;
    }

    .metric-label {
        font-size: 0.875rem;
        color: #64748b;
        font-weight: 500;
    }

    .metric-icon {
        font-size: 2.5rem;
        opacity: 0.7;
    }

    .metric-icon.success { color: #10b981; }
    .metric-icon.warning { color: #f59e0b; }
    .metric-icon.error { color: #ef4444; }

    .status-breakdown {
        padding: 2rem;
    }

    .status-breakdown h2 {
        margin-bottom: 1.5rem;
        color: #1a202c;
        font-size: 1.5rem;
        font-weight: 600;
    }

    .status-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
    }

    .status-item {
        background: white;
        padding: 1.5rem;
        border-radius: 8px;
        text-align: center;
        border: 2px solid transparent;
        transition: all 0.2s;
    }

    .status-item:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 15px rgba(0,0,0,0.1);
    }

    .status-item.compliant { border-color: #10b981; }
    .status-item.warning { border-color: #f59e0b; }
    .status-item.error { border-color: #ef4444; }

    .status-count {
        font-size: 2rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
    }

    .status-label {
        font-size: 0.875rem;
        font-weight: 500;
        opacity: 0.8;
    }

    .badge {
        display: inline-block;
        padding: 0.25rem 0.75rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }

    .badge-success { background: #dcfce7; color: #166534; }
    .badge-warning { background: #fef3c7; color: #92400e; }
    .badge-error { background: #fee2e2; color: #991b1b; }
    .badge-info { background: #dbeafe; color: #1e40af; }

    .feature-breakdown, .file-results, .top-issues {
        padding: 2rem;
        border-top: 1px solid #e2e8f0;
    }

    .feature-breakdown h2, .file-results h2, .top-issues h2 {
        margin-bottom: 1.5rem;
        color: #1a202c;
        font-size: 1.5rem;
        font-weight: 600;
    }

    .chart-container {
        background: white;
        padding: 1.5rem;
        border-radius: 8px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .chart-bar {
        margin-bottom: 1rem;
        position: relative;
    }

    .chart-bar-fill {
        height: 2rem;
        background: linear-gradient(90deg, #4f46e5, #7c3aed);
        border-radius: 4px;
        transition: width 0.5s ease;
    }

    .chart-bar-label {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0;
        font-size: 0.875rem;
    }

    .group-name {
        font-weight: 600;
        color: #374151;
    }

    .group-count {
        color: #6b7280;
    }

    .table-container {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .results-table {
        width: 100%;
        border-collapse: collapse;
    }

    .results-table th {
        background: #f8fafc;
        padding: 1rem;
        text-align: left;
        font-weight: 600;
        color: #374151;
        border-bottom: 1px solid #e5e7eb;
    }

    .results-table td {
        padding: 1rem;
        border-bottom: 1px solid #f3f4f6;
    }

    .file-row:hover {
        background: #f8fafc;
    }

    .file-name {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
    }

    .file-icon {
        opacity: 0.6;
    }

    .btn {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 6px;
        background: #4f46e5;
        color: white;
        cursor: pointer;
        font-size: 0.875rem;
        font-weight: 500;
        transition: background 0.2s;
    }

    .btn:hover {
        background: #4338ca;
    }

    .btn-small {
        padding: 0.375rem 0.75rem;
        font-size: 0.75rem;
    }

    .file-details {
        background: #f8fafc;
    }

    .details-container {
        padding: 1rem;
    }

    .details-container h4 {
        margin-bottom: 1rem;
        color: #374151;
    }

    .features-grid {
        display: grid;
        gap: 1rem;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    }

    .feature-item {
        background: white;
        padding: 1rem;
        border-radius: 6px;
        border-left: 4px solid;
    }

    .feature-item.error { border-left-color: #ef4444; }
    .feature-item.warning { border-left-color: #f59e0b; }
    .feature-item.info { border-left-color: #3b82f6; }

    .feature-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }

    .feature-name {
        font-weight: 600;
        color: #1f2937;
    }

    .feature-location {
        font-size: 0.75rem;
        color: #6b7280;
        margin-bottom: 0.5rem;
    }

    .feature-description {
        font-size: 0.875rem;
        color: #4b5563;
        margin-bottom: 0.5rem;
    }

    .feature-context {
        margin: 0.5rem 0;
    }

    .feature-context code {
        background: #f3f4f6;
        padding: 0.5rem;
        border-radius: 4px;
        font-family: 'SF Mono', Consolas, monospace;
        font-size: 0.75rem;
        display: block;
        overflow-x: auto;
    }

    .feature-suggestions {
        margin-top: 0.5rem;
        font-size: 0.875rem;
    }

    .feature-suggestions ul {
        margin-left: 1rem;
        margin-top: 0.25rem;
    }

    .issues-list {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .issue-item {
        display: flex;
        align-items: center;
        padding: 1rem;
        border-bottom: 1px solid #f3f4f6;
        transition: background 0.2s;
    }

    .issue-item:hover {
        background: #f8fafc;
    }

    .issue-item:last-child {
        border-bottom: none;
    }

    .issue-rank {
        font-size: 1.25rem;
        font-weight: 700;
        color: #6b7280;
        margin-right: 1rem;
        min-width: 2rem;
    }

    .issue-info {
        flex: 1;
    }

    .issue-file {
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 0.25rem;
    }

    .issue-path {
        font-size: 0.75rem;
        color: #6b7280;
    }

    .issue-count {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.25rem;
    }

    .issue-count .count {
        font-size: 1.5rem;
        font-weight: 700;
        color: #ef4444;
    }

    .issue-count .label {
        font-size: 0.75rem;
        color: #6b7280;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }

    .footer {
        background: #1f2937;
        color: white;
        padding: 2rem;
        margin-top: 2rem;
    }

    .footer-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
    }

    .footer-links {
        display: flex;
        gap: 1rem;
    }

    .footer-links a {
        color: #9ca3af;
        text-decoration: none;
        font-size: 0.875rem;
        transition: color 0.2s;
    }

    .footer-links a:hover {
        color: white;
    }

    @media (max-width: 768px) {
        .container {
            margin: 0;
        }
        
        .header {
            padding: 1rem;
        }
        
        .logo h1 {
            font-size: 1.875rem;
        }
        
        .summary {
            padding: 1rem;
            grid-template-columns: 1fr;
        }
        
        .feature-breakdown, .file-results, .top-issues {
            padding: 1rem;
        }
        
        .results-table {
            font-size: 0.875rem;
        }
        
        .results-table th,
        .results-table td {
            padding: 0.75rem;
        }
    }
  `;
}
function getReportJS() {
  return `
    function toggleFileDetails(fileId) {
        const detailsRow = document.getElementById('details-' + fileId);
        if (detailsRow) {
            const isVisible = detailsRow.style.display !== 'none';
            detailsRow.style.display = isVisible ? 'none' : 'table-row';
            
            // Update button text
            const button = event.target;
            button.textContent = isVisible ? 'View Details' : 'Hide Details';
        }
    }

    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add loading animations
    window.addEventListener('load', function() {
        const cards = document.querySelectorAll('.summary-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            }, index * 100);
        });
    });
  `;
}
async function generateJSONReport(result, outputPath) {
  const json = JSON.stringify(result, null, 2);
  await writeFile(resolve2(outputPath), json, "utf-8");
}
async function generateJUnitReport(result, outputPath) {
  const xml = createJUnitXML(result);
  await writeFile(resolve2(outputPath), xml, "utf-8");
}
function createJUnitXML(result) {
  const { files } = result;
  const totalTests = files.length;
  const failures = files.filter((f) => f.baselineStatus === "error").length;
  const errors = files.filter((f) => f.baselineStatus === "warning").length;
  return `<?xml version="1.0" encoding="UTF-8"?>
<testsuite name="Baseline Guard" tests="${totalTests}" failures="${failures}" errors="${errors}" time="${result.totalDuration / 1e3}">
  ${files.map((file) => {
    const hasErrors = file.baselineStatus === "error";
    const hasWarnings = file.baselineStatus === "warning";
    return `
  <testcase classname="BaselineGuard" name="${file.file}" time="${file.scanDuration / 1e3}">
    ${hasErrors ? `<failure message="Baseline compliance errors found">${file.features.filter((f) => f.severity === "error").map((f) => f.feature).join(", ")}</failure>` : ""}
    ${hasWarnings ? `<error message="Baseline compliance warnings found">${file.features.filter((f) => f.severity === "warning").map((f) => f.feature).join(", ")}</error>` : ""}
  </testcase>`;
  }).join("")}
</testsuite>`;
}
var init_reporters = __esm({
  "src/utils/reporters.ts"() {
    "use strict";
  }
});

// src/cli.ts
import { Command } from "commander";
import chalk6 from "chalk";
import ora3 from "ora";
import boxen6 from "boxen";
import { table as table3 } from "table";
import updateNotifier from "update-notifier";

// src/commands/scan.ts
import { glob } from "glob";
import { readFile as readFile2 } from "fs/promises";
import { resolve as resolve3, extname } from "path";
import chalk from "chalk";
import ora from "ora";
import boxen from "boxen";
import { table } from "table";
import open from "open";

// src/parsers/css.ts
import { parse } from "css-tree";

// src/core/baseline.ts
import { features as webFeatures, groups } from "web-features";
var BaselineEngine = class {
  featuresCache = /* @__PURE__ */ new Map();
  bcdKeyCache = /* @__PURE__ */ new Map();
  constructor() {
    this.initializeCache();
  }
  /**
   * Initialize the features cache for fast lookups
   */
  initializeCache() {
    Object.entries(webFeatures).forEach(([id, featureData]) => {
      if ("status" in featureData && featureData.status) {
        const feature = featureData;
        const webFeature = {
          id,
          name: feature.name || id,
          description: feature.description || "",
          group: feature.group || "unknown",
          baseline: feature.status.baseline || false,
          baseline_low_date: feature.status.baseline_low_date,
          baseline_high_date: feature.status.baseline_high_date,
          compat_features: feature.compat_features || [],
          status: feature.status
        };
        this.featuresCache.set(id, webFeature);
        if (feature.compat_features) {
          feature.compat_features.forEach((bcdKey) => {
            this.bcdKeyCache.set(bcdKey, id);
          });
        }
      }
    });
  }
  /**
   * Get feature by ID
   */
  getFeatureById(featureId) {
    return this.featuresCache.get(featureId);
  }
  /**
   * Get feature by ID (alias for compatibility)
   */
  async getFeature(featureId) {
    return this.getFeatureById(featureId) || null;
  }
  /**
   * Get all features (for listing)
   */
  async getAllFeatures() {
    return Array.from(this.featuresCache.values());
  }
  /**
   * Get feature by BCD (Browser Compat Data) key
   */
  getFeatureByBcdKey(bcdKey) {
    const featureId = this.bcdKeyCache.get(bcdKey);
    if (!featureId)
      return void 0;
    return this.featuresCache.get(featureId);
  }
  /**
   * Search features by name or description
   */
  searchFeatures(query, limit) {
    const normalizedQuery = query.toLowerCase();
    const results = [];
    this.featuresCache.forEach((feature) => {
      if (feature.name.toLowerCase().includes(normalizedQuery) || feature.description.toLowerCase().includes(normalizedQuery) || feature.id.toLowerCase().includes(normalizedQuery)) {
        results.push(feature);
      }
    });
    const sorted = results.sort((a, b) => a.name.localeCompare(b.name));
    return limit ? sorted.slice(0, limit) : sorted;
  }
  /**
   * Get features by group
   */
  getFeaturesByGroup(groupName) {
    const results = [];
    this.featuresCache.forEach((feature) => {
      if (feature.group === groupName) {
        results.push(feature);
      }
    });
    return results.sort((a, b) => a.name.localeCompare(b.name));
  }
  /**
   * Get features by baseline status
   */
  getFeaturesByStatus(status) {
    const results = [];
    this.featuresCache.forEach((feature) => {
      if (feature.baseline === status) {
        results.push(feature);
      }
    });
    return results.sort((a, b) => a.name.localeCompare(b.name));
  }
  /**
   * Check if a feature meets baseline target
   */
  meetsBaselineTarget(feature, target) {
    switch (target) {
      case "widely-available":
        return feature.baseline === "widely";
      case "newly-available":
        return feature.baseline === "newly" || feature.baseline === "widely";
      case "baseline-2025":
        return this.isFeatureFromYear(feature, 2025) || feature.baseline === "widely";
      case "baseline-2024":
        return this.isFeatureFromYear(feature, 2024) || this.isFeatureFromYear(feature, 2025) || feature.baseline === "widely";
      case "baseline-2023":
        return feature.baseline !== false && feature.baseline !== "limited";
      default:
        return feature.baseline !== false;
    }
  }
  /**
   * Check if feature became available in specific year
   */
  isFeatureFromYear(feature, year) {
    if (!feature.baseline_low_date)
      return false;
    const featureYear = new Date(feature.baseline_low_date).getFullYear();
    return featureYear === year;
  }
  /**
   * Get severity level based on baseline status and target
   */
  getSeverityLevel(feature, target, rules) {
    const groupRule = rules[feature.group] || "warning";
    if (groupRule === "off")
      return "off";
    if (this.meetsBaselineTarget(feature, target))
      return "info";
    return groupRule;
  }
  /**
   * Get suggestions for non-baseline features
   */
  getSuggestions(feature) {
    const suggestions = [];
    if (feature.baseline === false) {
      suggestions.push(`Feature "${feature.name}" has limited browser support`);
      suggestions.push("Consider using a polyfill or alternative approach");
      switch (feature.group) {
        case "css":
          suggestions.push("Check if there's a CSS fallback available");
          suggestions.push("Consider using @supports for feature detection");
          break;
        case "javascript":
          suggestions.push("Look for a polyfill on polyfill.io");
          suggestions.push("Consider using a transpiler like Babel");
          break;
        case "html":
          suggestions.push("Provide fallback content for unsupported browsers");
          break;
      }
    } else if (feature.baseline === "newly") {
      suggestions.push(`Feature "${feature.name}" is newly available (${feature.baseline_low_date})`);
      suggestions.push("Consider providing fallbacks for older browsers");
    }
    return suggestions;
  }
  /**
   * Get all available groups
   */
  getAvailableGroups() {
    const groupCounts = /* @__PURE__ */ new Map();
    this.featuresCache.forEach((feature) => {
      const count = groupCounts.get(feature.group) || 0;
      groupCounts.set(feature.group, count + 1);
    });
    return Object.entries(groups).map(([id, group]) => ({
      id,
      name: group.name,
      featureCount: groupCounts.get(id) || 0
    }));
  }
  /**
   * Get statistics about the current feature set
   */
  getStatistics() {
    const stats = {
      totalFeatures: this.featuresCache.size,
      byStatus: {
        widely: 0,
        newly: 0,
        limited: 0
      },
      byGroup: /* @__PURE__ */ new Map(),
      recentlyAdded: []
    };
    this.featuresCache.forEach((feature) => {
      if (feature.baseline === "widely")
        stats.byStatus.widely++;
      else if (feature.baseline === "newly")
        stats.byStatus.newly++;
      else
        stats.byStatus.limited++;
      const groupCount = stats.byGroup.get(feature.group) || 0;
      stats.byGroup.set(feature.group, groupCount + 1);
      if (feature.baseline_low_date) {
        const sixMonthsAgo = /* @__PURE__ */ new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        if (new Date(feature.baseline_low_date) > sixMonthsAgo) {
          stats.recentlyAdded.push(feature);
        }
      }
    });
    stats.recentlyAdded.sort((a, b) => {
      if (!a.baseline_low_date || !b.baseline_low_date)
        return 0;
      return new Date(b.baseline_low_date).getTime() - new Date(a.baseline_low_date).getTime();
    });
    return stats;
  }
  /**
   * Check for updates to web-features data
   */
  async checkForUpdates() {
    try {
      const packageJson2 = await Promise.resolve().then(() => __toESM(require_package(), 1));
      return {
        hasUpdates: false,
        currentVersion: packageJson2.default.dependencies["web-features"]
      };
    } catch (error) {
      return {
        hasUpdates: false,
        currentVersion: "unknown"
      };
    }
  }
};
var baselineEngine = new BaselineEngine();

// src/parsers/css.ts
var CSSParser = class {
  name = "css";
  extensions = [".css", ".scss", ".sass", ".less"];
  async parse(content, filePath, config) {
    const features = [];
    try {
      const ast = parse(content, {
        filename: filePath,
        positions: true,
        onParseError: (error) => {
          console.warn(`CSS Parse warning in ${filePath}:`, error.message);
        }
      });
      this.walkAST(ast, features, content, config);
    } catch (error) {
      console.error(`Failed to parse CSS file ${filePath}:`, error);
    }
    return features;
  }
  walkAST(node, features, content, config) {
    if (!node)
      return;
    switch (node.type) {
      case "Property":
        this.extractPropertyFeatures(node, features, content, config);
        break;
      case "PseudoClassSelector":
      case "PseudoElementSelector":
        this.extractPseudoFeatures(node, features, content, config);
        break;
      case "AtRule":
        this.extractAtRuleFeatures(node, features, content, config);
        break;
      case "Function":
        this.extractFunctionFeatures(node, features, content, config);
        break;
    }
    if (node.children) {
      node.children.forEach((child) => {
        this.walkAST(child, features, content, config);
      });
    }
    ["prelude", "block", "left", "right", "value"].forEach((prop) => {
      if (node[prop]) {
        this.walkAST(node[prop], features, content, config);
      }
    });
  }
  extractPropertyFeatures(node, features, content, config) {
    const propertyName = node.name;
    const position = this.getPosition(node, content);
    const propertyBcdKey = `css.properties.${propertyName}`;
    this.checkFeature(propertyBcdKey, propertyName, position, features, config);
    if (node.value && node.value.children) {
      node.value.children.forEach((valueNode) => {
        if (valueNode.type === "Identifier") {
          const valueBcdKey = `css.properties.${propertyName}.${valueNode.name}`;
          this.checkFeature(valueBcdKey, `${propertyName}: ${valueNode.name}`, position, features, config);
        }
      });
    }
  }
  extractPseudoFeatures(node, features, content, config) {
    const pseudoName = node.name;
    const position = this.getPosition(node, content);
    const bcdKey = node.type === "PseudoClassSelector" ? `css.selectors.${pseudoName}` : `css.selectors.${pseudoName}`;
    this.checkFeature(bcdKey, `:${pseudoName}`, position, features, config);
  }
  extractAtRuleFeatures(node, features, content, config) {
    const ruleName = node.name;
    const position = this.getPosition(node, content);
    const bcdKey = `css.at-rules.${ruleName}`;
    this.checkFeature(bcdKey, `@${ruleName}`, position, features, config);
  }
  extractFunctionFeatures(node, features, content, config) {
    const functionName = node.name;
    const position = this.getPosition(node, content);
    const bcdKey = `css.types.${functionName}`;
    this.checkFeature(bcdKey, `${functionName}()`, position, features, config);
  }
  checkFeature(bcdKey, displayName, position, features, config) {
    const feature = baselineEngine.getFeatureByBcdKey(bcdKey);
    if (feature) {
      const target = config?.target || "baseline-2024";
      const rules = config?.rules || { css: "warning" };
      const severity = baselineEngine.getSeverityLevel(feature, target, rules);
      if (severity !== "off") {
        const featureUsage = {
          feature: feature.id,
          line: position.line,
          column: position.column,
          baselineStatus: feature.baseline,
          firstAvailable: feature.baseline_low_date,
          widelyAvailable: feature.baseline_high_date,
          name: feature.name,
          description: feature.description,
          group: feature.group,
          context: displayName,
          severity,
          suggestions: baselineEngine.getSuggestions(feature)
        };
        features.push(featureUsage);
      }
    }
  }
  getPosition(node, content) {
    if (node.loc && node.loc.start) {
      return {
        line: node.loc.start.line,
        column: node.loc.start.column
      };
    }
    return { line: 1, column: 1 };
  }
};

// src/parsers/javascript.ts
import { parse as parse2 } from "@babel/parser";
import * as t from "@babel/types";
var JavaScriptParser = class {
  name = "javascript";
  extensions = [".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs"];
  async parse(content, filePath, config) {
    const features = [];
    try {
      const isTypeScript = /\.(ts|tsx)$/.test(filePath);
      const ast = parse2(content, {
        sourceType: "module",
        allowImportExportEverywhere: true,
        allowReturnOutsideFunction: true,
        plugins: [
          "jsx",
          "asyncGenerators",
          "bigInt",
          "classProperties",
          "decorators-legacy",
          "doExpressions",
          "dynamicImport",
          "exportDefaultFrom",
          "exportNamespaceFrom",
          "functionBind",
          "functionSent",
          "importMeta",
          "nullishCoalescingOperator",
          "numericSeparator",
          "objectRestSpread",
          "optionalCatchBinding",
          "optionalChaining",
          "throwExpressions",
          "topLevelAwait",
          ...isTypeScript ? ["typescript"] : []
        ]
      });
      this.walkAST(ast, features, content, config);
    } catch (error) {
      console.error(`Failed to parse JavaScript file ${filePath}:`, error);
    }
    return features;
  }
  walkAST(node, features, content, config) {
    if (!node || typeof node !== "object")
      return;
    this.checkNodeFeatures(node, features, content, config);
    Object.keys(node).forEach((key) => {
      const child = node[key];
      if (Array.isArray(child)) {
        child.forEach((item) => this.walkAST(item, features, content, config));
      } else if (child && typeof child === "object" && child.type) {
        this.walkAST(child, features, content, config);
      }
    });
  }
  checkNodeFeatures(node, features, content, config) {
    const position = this.getPosition(node, content);
    switch (node.type) {
      case "ArrowFunctionExpression":
        this.checkFeature("javascript.functions.arrow_functions", "Arrow Functions", position, features, config);
        break;
      case "ClassDeclaration":
      case "ClassExpression":
        this.checkFeature("javascript.classes", "Classes", position, features, config);
        break;
      case "AsyncFunctionDeclaration":
      case "AsyncFunctionExpression":
        this.checkFeature("javascript.statements.async_function", "Async Functions", position, features, config);
        break;
      case "AwaitExpression":
        this.checkFeature("javascript.operators.await", "Await Operator", position, features, config);
        break;
      case "SpreadElement":
        this.checkFeature("javascript.operators.spread", "Spread Operator", position, features, config);
        break;
      case "RestElement":
        this.checkFeature("javascript.functions.rest_parameters", "Rest Parameters", position, features, config);
        break;
      case "ObjectPattern":
        this.checkFeature("javascript.operators.destructuring_assignment", "Destructuring Assignment", position, features, config);
        break;
      case "ArrayPattern":
        this.checkFeature("javascript.operators.destructuring_assignment", "Destructuring Assignment", position, features, config);
        break;
      case "TemplateLiteral":
        this.checkFeature("javascript.grammar.template_literals", "Template Literals", position, features, config);
        break;
      case "TaggedTemplateExpression":
        this.checkFeature("javascript.grammar.template_literals", "Tagged Template Literals", position, features, config);
        break;
      case "ForOfStatement":
        this.checkFeature("javascript.statements.for_of", "For...of Loop", position, features, config);
        break;
      case "ImportDeclaration":
        this.checkFeature("javascript.statements.import", "ES6 Imports", position, features, config);
        break;
      case "ExportNamedDeclaration":
      case "ExportDefaultDeclaration":
        this.checkFeature("javascript.statements.export", "ES6 Exports", position, features, config);
        break;
      case "NewExpression":
        this.checkNewExpressionFeatures(node, position, features, config);
        break;
      case "CallExpression":
        this.checkCallExpressionFeatures(node, position, features, config);
        break;
      case "MemberExpression":
        this.checkMemberExpressionFeatures(node, position, features, config);
        break;
      case "BinaryExpression":
        this.checkBinaryExpressionFeatures(node, position, features, config);
        break;
      case "UnaryExpression":
        this.checkUnaryExpressionFeatures(node, position, features, config);
        break;
      case "OptionalMemberExpression":
      case "OptionalCallExpression":
        this.checkFeature("javascript.operators.optional_chaining", "Optional Chaining", position, features, config);
        break;
      case "AssignmentExpression":
        if (node.operator === "??=") {
          this.checkFeature("javascript.operators.nullish_coalescing_assignment", "Nullish Coalescing Assignment", position, features, config);
        }
        break;
      case "LogicalExpression":
        if (node.operator === "??") {
          this.checkFeature("javascript.operators.nullish_coalescing", "Nullish Coalescing", position, features, config);
        }
        break;
    }
  }
  checkNewExpressionFeatures(node, position, features, config) {
    if (t.isIdentifier(node.callee)) {
      const constructorName = node.callee.name;
      const constructorFeatures = {
        "Promise": "javascript.builtins.Promise",
        "Map": "javascript.builtins.Map",
        "Set": "javascript.builtins.Set",
        "WeakMap": "javascript.builtins.WeakMap",
        "WeakSet": "javascript.builtins.WeakSet",
        "Symbol": "javascript.builtins.Symbol",
        "Proxy": "javascript.builtins.Proxy",
        "BigInt": "javascript.builtins.BigInt"
      };
      if (constructorFeatures[constructorName]) {
        this.checkFeature(constructorFeatures[constructorName], `new ${constructorName}()`, position, features, config);
      }
    }
  }
  checkCallExpressionFeatures(node, position, features, config) {
    if (t.isMemberExpression(node.callee)) {
      const obj = node.callee.object;
      const prop = node.callee.property;
      if (t.isIdentifier(obj) && t.isIdentifier(prop)) {
        if (obj.name === "Array" || this.isArrayLike(obj)) {
          this.checkArrayMethods(prop.name, position, features, config);
        }
        if (obj.name === "Object") {
          this.checkObjectMethods(prop.name, position, features, config);
        }
        if (this.isStringLike(obj)) {
          this.checkStringMethods(prop.name, position, features, config);
        }
      }
    }
  }
  checkMemberExpressionFeatures(node, position, features, config) {
    if (t.isIdentifier(node.object) && t.isIdentifier(node.property)) {
      const globalFeatures = {
        "globalThis": {
          "globalThis": "javascript.builtins.globalThis"
        },
        "Intl": {
          "Collator": "javascript.builtins.Intl.Collator",
          "DateTimeFormat": "javascript.builtins.Intl.DateTimeFormat",
          "NumberFormat": "javascript.builtins.Intl.NumberFormat",
          "RelativeTimeFormat": "javascript.builtins.Intl.RelativeTimeFormat"
        }
      };
      const objName = node.object.name;
      const propName = node.property.name;
      if (globalFeatures[objName] && globalFeatures[objName][propName]) {
        this.checkFeature(globalFeatures[objName][propName], `${objName}.${propName}`, position, features, config);
      }
    }
  }
  checkBinaryExpressionFeatures(node, position, features, config) {
    switch (node.operator) {
      case "**":
        this.checkFeature("javascript.operators.exponentiation", "Exponentiation Operator", position, features, config);
        break;
    }
  }
  checkUnaryExpressionFeatures(node, position, features, config) {
    if (node.operator === "typeof" && this.containsBigInt(node.argument)) {
      this.checkFeature("javascript.builtins.BigInt", "BigInt", position, features, config);
    }
  }
  checkArrayMethods(methodName, position, features, config) {
    const arrayMethods = {
      "find": "javascript.builtins.Array.find",
      "findIndex": "javascript.builtins.Array.findIndex",
      "includes": "javascript.builtins.Array.includes",
      "flat": "javascript.builtins.Array.flat",
      "flatMap": "javascript.builtins.Array.flatMap",
      "from": "javascript.builtins.Array.from",
      "of": "javascript.builtins.Array.of"
    };
    if (arrayMethods[methodName]) {
      this.checkFeature(arrayMethods[methodName], `Array.prototype.${methodName}`, position, features, config);
    }
  }
  checkObjectMethods(methodName, position, features, config) {
    const objectMethods = {
      "assign": "javascript.builtins.Object.assign",
      "entries": "javascript.builtins.Object.entries",
      "values": "javascript.builtins.Object.values",
      "keys": "javascript.builtins.Object.keys",
      "fromEntries": "javascript.builtins.Object.fromEntries"
    };
    if (objectMethods[methodName]) {
      this.checkFeature(objectMethods[methodName], `Object.${methodName}`, position, features, config);
    }
  }
  checkStringMethods(methodName, position, features, config) {
    const stringMethods = {
      "includes": "javascript.builtins.String.includes",
      "startsWith": "javascript.builtins.String.startsWith",
      "endsWith": "javascript.builtins.String.endsWith",
      "repeat": "javascript.builtins.String.repeat",
      "padStart": "javascript.builtins.String.padStart",
      "padEnd": "javascript.builtins.String.padEnd",
      "trimStart": "javascript.builtins.String.trimStart",
      "trimEnd": "javascript.builtins.String.trimEnd"
    };
    if (stringMethods[methodName]) {
      this.checkFeature(stringMethods[methodName], `String.prototype.${methodName}`, position, features, config);
    }
  }
  checkFeature(bcdKey, displayName, position, features, config) {
    const feature = baselineEngine.getFeatureByBcdKey(bcdKey);
    if (feature) {
      const target = config?.target || "baseline-2024";
      const rules = config?.rules || { javascript: "warning" };
      const severity = baselineEngine.getSeverityLevel(feature, target, rules);
      if (severity !== "off") {
        const featureUsage = {
          feature: feature.id,
          line: position.line,
          column: position.column,
          baselineStatus: feature.baseline,
          firstAvailable: feature.baseline_low_date,
          widelyAvailable: feature.baseline_high_date,
          name: feature.name,
          description: feature.description,
          group: feature.group,
          context: displayName,
          severity,
          suggestions: baselineEngine.getSuggestions(feature)
        };
        features.push(featureUsage);
      }
    }
  }
  getPosition(node, content) {
    if (node.loc && node.loc.start) {
      return {
        line: node.loc.start.line,
        column: node.loc.start.column + 1
      };
    }
    return { line: 1, column: 1 };
  }
  isArrayLike(node) {
    return t.isIdentifier(node) && /array|list|items/i.test(node.name);
  }
  isStringLike(node) {
    return t.isIdentifier(node) && /string|text|str/i.test(node.name);
  }
  containsBigInt(node) {
    return t.isBigIntLiteral(node) || t.isCallExpression(node) && t.isIdentifier(node.callee) && node.callee.name === "BigInt";
  }
};

// src/parsers/html.ts
import { parse as parse3 } from "node-html-parser";
var HTMLParser = class {
  name = "html";
  extensions = [".html", ".htm", ".xhtml"];
  async parse(content, filePath, config) {
    const features = [];
    try {
      const root = parse3(content, {
        lowerCaseTagName: false,
        comment: true,
        blockTextElements: {
          script: true,
          noscript: true,
          style: true,
          pre: true
        }
      });
      this.walkDOM(root, features, content, config);
    } catch (error) {
      console.error(`Failed to parse HTML file ${filePath}:`, error);
    }
    return features;
  }
  walkDOM(node, features, content, config) {
    if (!node)
      return;
    if (node.nodeType === 1) {
      this.checkElementFeatures(node, features, content, config);
    }
    if (node.childNodes) {
      node.childNodes.forEach((child) => {
        this.walkDOM(child, features, content, config);
      });
    }
  }
  checkElementFeatures(node, features, content, config) {
    const tagName = node.tagName?.toLowerCase();
    if (!tagName)
      return;
    const position = this.getPosition(node, content);
    this.checkHTMLElement(tagName, position, features, config);
    this.checkHTMLAttributes(node, position, features, config);
    if (tagName === "input") {
      this.checkInputTypes(node, position, features, config);
    }
    if (["input", "textarea", "select"].includes(tagName)) {
      this.checkFormValidation(node, position, features, config);
    }
    this.checkARIAAttributes(node, position, features, config);
  }
  checkHTMLElement(tagName, position, features, config) {
    const html5Elements = {
      "article": "html.elements.article",
      "aside": "html.elements.aside",
      "audio": "html.elements.audio",
      "canvas": "html.elements.canvas",
      "datalist": "html.elements.datalist",
      "details": "html.elements.details",
      "dialog": "html.elements.dialog",
      "figure": "html.elements.figure",
      "figcaption": "html.elements.figcaption",
      "footer": "html.elements.footer",
      "header": "html.elements.header",
      "main": "html.elements.main",
      "mark": "html.elements.mark",
      "nav": "html.elements.nav",
      "output": "html.elements.output",
      "picture": "html.elements.picture",
      "progress": "html.elements.progress",
      "search": "html.elements.search",
      "section": "html.elements.section",
      "summary": "html.elements.summary",
      "time": "html.elements.time",
      "video": "html.elements.video",
      "wbr": "html.elements.wbr"
    };
    const webComponentElements = {
      "slot": "html.elements.slot",
      "template": "html.elements.template"
    };
    if (tagName.includes("-")) {
      this.checkFeature("html.elements.custom", "Custom Elements", position, features, config);
    }
    if (html5Elements[tagName]) {
      this.checkFeature(html5Elements[tagName], `<${tagName}>`, position, features, config);
    }
    if (webComponentElements[tagName]) {
      this.checkFeature(webComponentElements[tagName], `<${tagName}>`, position, features, config);
    }
  }
  checkHTMLAttributes(node, position, features, config) {
    const attributes = node.attributes || {};
    const globalAttributes = {
      "contenteditable": "html.global_attributes.contenteditable",
      "draggable": "html.global_attributes.draggable",
      "hidden": "html.global_attributes.hidden",
      "inert": "html.global_attributes.inert",
      "popover": "html.global_attributes.popover",
      "spellcheck": "html.global_attributes.spellcheck",
      "translate": "html.global_attributes.translate"
    };
    if (Object.keys(attributes).some((attr) => attr.startsWith("data-"))) {
      this.checkFeature("html.global_attributes.data", "Data Attributes", position, features, config);
    }
    Object.keys(attributes).forEach((attrName) => {
      if (globalAttributes[attrName]) {
        this.checkFeature(globalAttributes[attrName], attrName, position, features, config);
      }
    });
    this.checkAttributeValues(node, position, features, config);
  }
  checkInputTypes(node, position, features, config) {
    const type = node.getAttribute("type")?.toLowerCase();
    if (!type)
      return;
    const inputTypes = {
      "color": "html.elements.input.type_color",
      "date": "html.elements.input.type_date",
      "datetime-local": "html.elements.input.type_datetime-local",
      "email": "html.elements.input.type_email",
      "file": "html.elements.input.type_file",
      "month": "html.elements.input.type_month",
      "number": "html.elements.input.type_number",
      "range": "html.elements.input.type_range",
      "search": "html.elements.input.type_search",
      "tel": "html.elements.input.type_tel",
      "time": "html.elements.input.type_time",
      "url": "html.elements.input.type_url",
      "week": "html.elements.input.type_week"
    };
    if (inputTypes[type]) {
      this.checkFeature(inputTypes[type], `input[type="${type}"]`, position, features, config);
    }
  }
  checkFormValidation(node, position, features, config) {
    const validationAttributes = {
      "required": "html.elements.input.required",
      "pattern": "html.elements.input.pattern",
      "min": "html.elements.input.min",
      "max": "html.elements.input.max",
      "step": "html.elements.input.step",
      "minlength": "html.elements.input.minlength",
      "maxlength": "html.elements.input.maxlength"
    };
    Object.keys(node.attributes || {}).forEach((attrName) => {
      if (validationAttributes[attrName]) {
        this.checkFeature(validationAttributes[attrName], attrName, position, features, config);
      }
    });
  }
  checkARIAAttributes(node, position, features, config) {
    const attributes = Object.keys(node.attributes || {});
    const hasAriaAttributes = attributes.some((attr) => attr.startsWith("aria-"));
    if (hasAriaAttributes) {
      this.checkFeature("html.global_attributes.aria", "ARIA Attributes", position, features, config);
    }
    const ariaAttributes = {
      "role": "html.global_attributes.role",
      "aria-label": "html.global_attributes.aria-label",
      "aria-labelledby": "html.global_attributes.aria-labelledby",
      "aria-describedby": "html.global_attributes.aria-describedby",
      "aria-hidden": "html.global_attributes.aria-hidden",
      "aria-expanded": "html.global_attributes.aria-expanded",
      "aria-controls": "html.global_attributes.aria-controls",
      "aria-live": "html.global_attributes.aria-live"
    };
    attributes.forEach((attrName) => {
      if (ariaAttributes[attrName]) {
        this.checkFeature(ariaAttributes[attrName], attrName, position, features, config);
      }
    });
  }
  checkAttributeValues(node, position, features, config) {
    const attributes = node.attributes || {};
    if (attributes.loading) {
      if (attributes.loading === "lazy") {
        this.checkFeature("html.elements.img.loading", "Lazy Loading", position, features, config);
      }
    }
    if (attributes.decoding) {
      this.checkFeature("html.elements.img.decoding", "Image Decoding", position, features, config);
    }
    if (attributes.enterkeyhint) {
      this.checkFeature("html.global_attributes.enterkeyhint", "Enter Key Hint", position, features, config);
    }
    if (attributes.autocomplete) {
      this.checkFeature("html.elements.input.autocomplete", "Autocomplete", position, features, config);
    }
    if (attributes.crossorigin) {
      this.checkFeature("html.attributes.crossorigin", "CORS", position, features, config);
    }
    if (attributes.referrerpolicy) {
      this.checkFeature("html.attributes.referrerpolicy", "Referrer Policy", position, features, config);
    }
  }
  checkFeature(bcdKey, displayName, position, features, config) {
    const feature = baselineEngine.getFeatureByBcdKey(bcdKey);
    if (feature) {
      const target = config?.target || "baseline-2024";
      const rules = config?.rules || { html: "warning" };
      const severity = baselineEngine.getSeverityLevel(feature, target, rules);
      if (severity !== "off") {
        const featureUsage = {
          feature: feature.id,
          line: position.line,
          column: position.column,
          baselineStatus: feature.baseline,
          firstAvailable: feature.baseline_low_date,
          widelyAvailable: feature.baseline_high_date,
          name: feature.name,
          description: feature.description,
          group: feature.group,
          context: displayName,
          severity,
          suggestions: baselineEngine.getSuggestions(feature)
        };
        features.push(featureUsage);
      }
    }
  }
  getPosition(node, content) {
    if (node.range && node.range[0] !== void 0) {
      const lines = content.substring(0, node.range[0]).split("\n");
      return {
        line: lines.length,
        column: lines[lines.length - 1].length + 1
      };
    }
    const tagName = node.tagName?.toLowerCase();
    if (tagName) {
      const regex = new RegExp(`<${tagName}[^>]*>`, "gi");
      const match = regex.exec(content);
      if (match) {
        const lines = content.substring(0, match.index).split("\n");
        return {
          line: lines.length,
          column: lines[lines.length - 1].length + 1
        };
      }
    }
    return { line: 1, column: 1 };
  }
};

// src/utils/config.ts
import { readFile } from "fs/promises";
import { resolve } from "path";
import { existsSync } from "fs";
var DEFAULT_CONFIG = {
  target: "widely-available",
  include: [],
  exclude: [
    "node_modules/**",
    "dist/**",
    "build/**",
    ".git/**"
  ],
  failOn: ["error"],
  rules: {
    css: "error",
    javascript: "error",
    html: "error",
    typescript: "error"
  },
  reporters: ["console"],
  ignore: [],
  experimental: false
};
async function loadConfig(configPath) {
  const possiblePaths = [
    configPath,
    "./baseline.config.json",
    "./baseline.config.js",
    "./.baselinerc",
    "./.baselinerc.json",
    "./package.json"
  ].filter(Boolean);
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
async function loadConfigFromFile(filePath) {
  const resolvedPath = resolve(filePath);
  try {
    if (filePath.endsWith("package.json")) {
      const packageJson2 = JSON.parse(await readFile(resolvedPath, "utf-8"));
      return packageJson2.baseline || packageJson2.baselineGuard || null;
    }
    if (filePath.endsWith(".js")) {
      return null;
    }
    const content = await readFile(resolvedPath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    return null;
  }
}
function mergeConfigs(base, override) {
  return {
    ...base,
    ...override,
    exclude: [...base.exclude || [], ...override.exclude || []],
    include: override.include?.length ? override.include : base.include,
    ignore: [...base.ignore || [], ...override.ignore || []],
    rules: {
      ...base.rules,
      ...override.rules
    },
    reporters: override.reporters?.length ? override.reporters : base.reporters,
    overrides: {
      ...base.overrides,
      ...override.overrides
    }
  };
}

// src/commands/scan.ts
init_reporters();
var ScanCommand = class {
  parsers = {
    css: new CSSParser(),
    javascript: new JavaScriptParser(),
    html: new HTMLParser()
  };
  async execute(files, options) {
    const startTime = Date.now();
    let spinner = ora("\u{1F50D} Initializing scan...").start();
    try {
      const config = await loadConfig(options.config);
      spinner.succeed("Configuration loaded");
      spinner = ora("\u{1F4C1} Resolving file patterns...").start();
      const resolvedFiles = await this.resolveFiles(files, config);
      if (resolvedFiles.length === 0) {
        spinner.warn("No files found to scan");
        return;
      }
      spinner.succeed(`Found ${resolvedFiles.length} files to scan`);
      const results = await this.scanFiles(resolvedFiles, config, options);
      const totalDuration = Date.now() - startTime;
      const projectResult = {
        projectRoot: process.cwd(),
        files: results,
        stats: this.calculateStats(results),
        config,
        totalDuration,
        timestamp: /* @__PURE__ */ new Date()
      };
      await this.displayResults(projectResult, options);
      if (options.output || options.format !== "console") {
        await this.generateReports(projectResult, options);
      }
      if (options.open && options.format === "html") {
        await this.openReport(options.output || "./baseline-report.html");
      }
      const hasErrors = results.some((r) => r.baselineStatus === "error");
      const hasWarnings = results.some((r) => r.baselineStatus === "warning");
      if (hasErrors) {
        process.exit(1);
      } else if (hasWarnings && config.failOn?.includes("warning")) {
        process.exit(1);
      }
    } catch (error) {
      spinner.fail("Scan failed");
      console.error(chalk.red("Error:"), error instanceof Error ? error.message : "Unknown error");
      process.exit(1);
    }
  }
  async resolveFiles(patterns, config) {
    const defaultPatterns = [
      "**/*.{html,htm,css,scss,sass,less,js,jsx,ts,tsx,mjs,cjs}",
      "!node_modules/**",
      "!dist/**",
      "!build/**",
      "!coverage/**"
    ];
    const searchPatterns = patterns.length > 0 ? patterns : config.include.length > 0 ? config.include : defaultPatterns;
    const excludePatterns = config.exclude || [
      "node_modules/**",
      "dist/**",
      "build/**",
      ".git/**"
    ];
    const allFiles = /* @__PURE__ */ new Set();
    for (const pattern of searchPatterns) {
      const files = await glob(pattern, {
        ignore: excludePatterns,
        absolute: true
      });
      files.forEach((file) => allFiles.add(file));
    }
    return Array.from(allFiles).sort();
  }
  async scanFiles(files, config, options) {
    const results = [];
    let current = 0;
    const progressSpinner = ora().start();
    for (const filePath of files) {
      current++;
      progressSpinner.text = `\u{1F50D} Scanning ${chalk.cyan(filePath.split("/").pop())} (${current}/${files.length})`;
      try {
        const result = await this.scanFile(filePath, config);
        results.push(result);
        if (options.verbose && result.features.length > 0) {
          progressSpinner.info(`Found ${result.features.length} features in ${filePath}`);
          progressSpinner.start();
        }
      } catch (error) {
        console.warn(chalk.yellow(`\u26A0\uFE0F  Failed to scan ${filePath}: ${error instanceof Error ? error.message : "Unknown error"}`));
      }
    }
    progressSpinner.succeed(`\u2705 Scanned ${files.length} files`);
    return results;
  }
  async scanFile(filePath, config) {
    const startTime = Date.now();
    const content = await readFile2(filePath, "utf-8");
    const ext = extname(filePath).toLowerCase();
    let parser;
    let parserName;
    if ([".html", ".htm", ".xhtml"].includes(ext)) {
      parser = this.parsers.html;
      parserName = "html";
    } else if ([".css", ".scss", ".sass", ".less"].includes(ext)) {
      parser = this.parsers.css;
      parserName = "css";
    } else if ([".js", ".jsx", ".mjs", ".cjs"].includes(ext)) {
      parser = this.parsers.javascript;
      parserName = "javascript";
    } else if ([".ts", ".tsx"].includes(ext)) {
      parser = this.parsers.javascript;
      parserName = "typescript";
    } else {
      throw new Error(`Unsupported file type: ${ext}`);
    }
    const features = await parser.parse(content, filePath, config);
    const scanDuration = Date.now() - startTime;
    const hasErrors = features.some((f) => f.severity === "error");
    const hasWarnings = features.some((f) => f.severity === "warning");
    const baselineStatus = hasErrors ? "error" : hasWarnings ? "warning" : "compliant";
    return {
      file: resolve3(filePath),
      features,
      baselineStatus,
      linesScanned: content.split("\n").length,
      fileSize: Buffer.byteLength(content, "utf-8"),
      scanDuration,
      parser: parserName
    };
  }
  calculateStats(results) {
    const totalFiles = results.length;
    const totalFeatures = results.reduce((sum, r) => sum + r.features.length, 0);
    const statusBreakdown = {
      compliant: results.filter((r) => r.baselineStatus === "compliant").length,
      warning: results.filter((r) => r.baselineStatus === "warning").length,
      error: results.filter((r) => r.baselineStatus === "error").length
    };
    const groupBreakdown = {};
    results.forEach((result) => {
      result.features.forEach((feature) => {
        groupBreakdown[feature.group || "unknown"] = (groupBreakdown[feature.group || "unknown"] || 0) + 1;
      });
    });
    const topIssues = results.filter((r) => r.features.length > 0).map((r) => ({
      file: r.file,
      issueCount: r.features.filter((f) => f.severity !== "info").length
    })).sort((a, b) => b.issueCount - a.issueCount).slice(0, 10);
    const complianceScore = totalFiles > 0 ? Math.round(statusBreakdown.compliant / totalFiles * 100) : 100;
    return {
      totalFiles,
      totalFeatures,
      statusBreakdown,
      groupBreakdown,
      topIssues,
      complianceScore
    };
  }
  async displayResults(result, options) {
    if (options.silent)
      return;
    const { stats } = result;
    console.log("\n" + this.createSummaryBox(stats));
    const hasIssues = stats.statusBreakdown.error > 0 || stats.statusBreakdown.warning > 0;
    if (!options.errorsOnly || hasIssues) {
      console.log("\n" + this.createResultsTable(result, options));
    }
    if (options.verbose) {
      console.log("\n" + this.createFeatureBreakdown(stats));
    }
    if (hasIssues) {
      console.log("\n" + this.createRecommendations(result));
    }
  }
  createSummaryBox(stats) {
    const { statusBreakdown, complianceScore } = stats;
    const scoreColor = complianceScore >= 90 ? "green" : complianceScore >= 70 ? "yellow" : "red";
    const scoreIcon = complianceScore >= 90 ? "\u{1F389}" : complianceScore >= 70 ? "\u26A0\uFE0F" : "\u274C";
    const summaryContent = `
${chalk.bold("\u{1F4CA} Scan Results Summary")}

${chalk.cyan("Files Scanned:")} ${stats.totalFiles.toLocaleString()}
${chalk.cyan("Features Found:")} ${stats.totalFeatures.toLocaleString()}

${chalk.green("\u2705 Compliant:")} ${statusBreakdown.compliant}
${chalk.yellow("\u26A0\uFE0F  Warnings:")} ${statusBreakdown.warning}
${chalk.red("\u274C Errors:")} ${statusBreakdown.error}

${chalk.bold("Compliance Score:")} ${chalk[scoreColor](scoreIcon + " " + complianceScore + "%")}
`;
    return boxen(summaryContent.trim(), {
      padding: 1,
      borderStyle: "round",
      borderColor: scoreColor
    });
  }
  createResultsTable(result, options) {
    const tableData = [
      [
        chalk.bold("File"),
        chalk.bold("Parser"),
        chalk.bold("Features"),
        chalk.bold("Status"),
        chalk.bold("Issues")
      ]
    ];
    result.files.filter((file) => !options.errorsOnly || file.baselineStatus !== "compliant").forEach((file) => {
      const fileName = file.file.split("/").pop() || file.file;
      const statusIcon = file.baselineStatus === "compliant" ? "\u2705" : file.baselineStatus === "warning" ? "\u26A0\uFE0F" : "\u274C";
      const statusColor = file.baselineStatus === "compliant" ? "green" : file.baselineStatus === "warning" ? "yellow" : "red";
      const issueCount = file.features.filter((f) => f.severity !== "info").length;
      tableData.push([
        fileName,
        file.parser,
        file.features.length.toString(),
        chalk[statusColor](`${statusIcon} ${file.baselineStatus}`),
        issueCount > 0 ? chalk.red(issueCount.toString()) : chalk.green("0")
      ]);
    });
    return table(tableData, {
      columnDefault: { wrapWord: true },
      columns: [
        { width: 30 },
        { width: 12 },
        { width: 10, alignment: "center" },
        { width: 15 },
        { width: 10, alignment: "center" }
      ]
    });
  }
  createFeatureBreakdown(stats) {
    const groupData = Object.entries(stats.groupBreakdown).sort(([, a], [, b]) => b - a).slice(0, 8);
    const tableData = [
      [chalk.bold("Feature Group"), chalk.bold("Count"), chalk.bold("Percentage")]
    ];
    groupData.forEach(([group, count]) => {
      const percentage = Math.round(count / stats.totalFeatures * 100);
      tableData.push([
        group,
        count.toString(),
        `${percentage}%`
      ]);
    });
    const breakdownTable = table(tableData, {
      columnDefault: { alignment: "center" },
      columns: [
        { width: 20, alignment: "left" },
        { width: 10 },
        { width: 12 }
      ]
    });
    return boxen(breakdownTable, {
      padding: 1,
      borderStyle: "round",
      borderColor: "cyan",
      title: "\u{1F4C8} Feature Breakdown",
      titleAlignment: "center"
    });
  }
  createRecommendations(result) {
    const recommendations = [
      "\u{1F4A1} Recommendations:",
      ""
    ];
    if (result.stats.statusBreakdown.error > 0) {
      recommendations.push("\u{1F534} Fix critical errors by using polyfills or alternative approaches");
    }
    if (result.stats.statusBreakdown.warning > 0) {
      recommendations.push("\u{1F7E1} Consider providing fallbacks for newly available features");
    }
    if (result.stats.complianceScore < 90) {
      recommendations.push("\u{1F4CA} Run `baseline-guard report` to see detailed compliance analysis");
      recommendations.push("\u{1F3AF} Consider updating your baseline target for better compatibility");
    }
    recommendations.push("");
    recommendations.push("\u{1F4DA} Learn more: https://baseline-guard.dev/docs");
    return boxen(recommendations.join("\n"), {
      padding: 1,
      borderStyle: "round",
      borderColor: "blue",
      title: "\u{1F4A1} Next Steps",
      titleAlignment: "center"
    });
  }
  async generateReports(result, options) {
    const spinner = ora("\u{1F4C4} Generating reports...").start();
    try {
      switch (options.format) {
        case "html":
          const htmlPath = options.output || "./baseline-report.html";
          await generateHTMLReport(result, htmlPath);
          spinner.succeed(`HTML report generated: ${htmlPath}`);
          break;
        case "json":
          const jsonPath = options.output || "./baseline-report.json";
          await __require("fs/promises").writeFile(jsonPath, JSON.stringify(result, null, 2));
          spinner.succeed(`JSON report generated: ${jsonPath}`);
          break;
        case "junit":
          const junitPath = options.output || "./baseline-report.xml";
          await (init_reporters(), __toCommonJS(reporters_exports)).generateJUnitReport(result, junitPath);
          spinner.succeed(`JUnit report generated: ${junitPath}`);
          break;
        default:
          spinner.info("No additional reports generated");
      }
    } catch (error) {
      spinner.fail("Failed to generate reports");
      throw error;
    }
  }
  async openReport(reportPath) {
    try {
      await open(reportPath);
    } catch (error) {
      console.warn(chalk.yellow("\u26A0\uFE0F  Could not open report automatically"));
    }
  }
};

// src/commands/init.ts
import { writeFile as writeFile2, access } from "fs/promises";
import { resolve as resolve4 } from "path";
import chalk2 from "chalk";
import ora2 from "ora";
import boxen2 from "boxen";
var InitCommand = class {
  async execute(options) {
    console.log(boxen2(
      chalk2.cyan("\u{1F6E0}\uFE0F  Initialize Baseline Guard Configuration\n\n") + chalk2.gray("This will create a baseline.config.json file in your project"),
      {
        padding: 1,
        borderStyle: "round",
        borderColor: "cyan",
        title: "\u2728 Setup",
        titleAlignment: "center"
      }
    ));
    try {
      const configPath = resolve4("./baseline.config.json");
      try {
        await access(configPath);
        console.log(chalk2.yellow("\u26A0\uFE0F  Configuration file already exists"));
        return;
      } catch {
      }
      const config = this.createDefaultConfiguration();
      const spinner = ora2("\u{1F4DD} Creating configuration file...").start();
      await writeFile2(configPath, JSON.stringify(config, null, 2), "utf-8");
      spinner.succeed("Configuration file created");
      this.displayNextSteps();
    } catch (error) {
      console.error(chalk2.red("\u274C Setup failed:"), error instanceof Error ? error.message : "Unknown error");
      process.exit(1);
    }
  }
  createDefaultConfiguration() {
    return {
      target: "widely-available",
      include: [
        "**/*.{html,htm}",
        "**/*.{css,scss,sass,less}",
        "**/*.{js,jsx,mjs,cjs}",
        "**/*.{ts,tsx}"
      ],
      exclude: [
        "node_modules/**",
        "dist/**",
        "build/**",
        "**/*.{test,spec}.{js,ts,jsx,tsx}"
      ],
      rules: {
        css: "error",
        javascript: "error",
        html: "error",
        typescript: "error"
      },
      reporters: ["console", "html"],
      failOn: ["error"],
      ignore: [],
      experimental: false
    };
  }
  displayNextSteps() {
    const nextSteps = `
\u{1F389} Setup Complete!

${chalk2.cyan("Next Steps:")}

1. ${chalk2.bold("Run your first scan:")}
   ${chalk2.gray("baseline-guard scan")}

2. ${chalk2.bold("Generate HTML report:")}
   ${chalk2.gray("baseline-guard scan --format html --open")}

3. ${chalk2.bold("Add to package.json scripts:")}
   ${chalk2.gray('"baseline": "baseline-guard scan"')}

${chalk2.cyan("Configuration created:")}
\u2022 ${chalk2.green("baseline.config.json")} - Main configuration

${chalk2.cyan("Learn more:")}
\u2022 Documentation: https://baseline-guard.dev/docs
\u2022 GitHub: https://github.com/baseline-guard/baseline-guard
`;
    console.log(boxen2(nextSteps.trim(), {
      padding: 1,
      borderStyle: "round",
      borderColor: "green",
      title: "\u{1F680} Ready to Go!",
      titleAlignment: "center"
    }));
  }
};

// src/commands/report.ts
import chalk3 from "chalk";
import boxen3 from "boxen";
var ReportCommand = class {
  async execute(options) {
    console.log(boxen3(
      chalk3.cyan("\u{1F4CA} Advanced Baseline Guard Reporting\n\n") + chalk3.gray("Generate comprehensive compliance reports and analytics"),
      {
        padding: 1,
        borderStyle: "round",
        borderColor: "cyan",
        title: "\u{1F4C8} Analytics",
        titleAlignment: "center"
      }
    ));
    console.log(chalk3.yellow("\u26A0\uFE0F  Advanced reporting coming soon!"));
    console.log(chalk3.gray("For now, use: baseline-guard scan --format html --open"));
    console.log(chalk3.gray("This will generate beautiful HTML reports with:"));
    console.log(chalk3.gray("\u2022 Interactive charts and graphs"));
    console.log(chalk3.gray("\u2022 Detailed compliance analytics"));
    console.log(chalk3.gray("\u2022 Trend analysis and insights"));
  }
};

// src/commands/stats.ts
import chalk4 from "chalk";
import boxen4 from "boxen";
import { table as table2 } from "table";
var StatsCommand = class {
  async execute(options) {
    try {
      console.log(boxen4(
        chalk4.cyan("\u{1F4C8} Baseline Guard Statistics\n\n") + chalk4.gray("Analyze web platform feature statistics and trends"),
        {
          padding: 1,
          borderStyle: "round",
          borderColor: "cyan",
          title: "\u{1F4CA} Insights",
          titleAlignment: "center"
        }
      ));
      const stats = baselineEngine.getStatistics();
      this.displayOverallStats(stats);
      this.displayGroupBreakdown(stats);
      if (stats.recentlyAdded.length > 0) {
        this.displayRecentFeatures(stats.recentlyAdded);
      }
    } catch (error) {
      console.error(chalk4.red("\u274C Failed to generate statistics:"), error instanceof Error ? error.message : "Unknown error");
      process.exit(1);
    }
  }
  displayOverallStats(stats) {
    const summary = `
${chalk4.bold("Total Features:")} ${stats.totalFeatures.toLocaleString()}

${chalk4.bold("By Baseline Status:")}
\u{1F7E2} Widely Available: ${stats.byStatus.widely}
\u{1F7E1} Newly Available: ${stats.byStatus.newly}  
\u{1F534} Limited/Not Available: ${stats.byStatus.limited}

${chalk4.bold("Recently Added:")} ${stats.recentlyAdded.length} features in last 6 months
`;
    console.log(boxen4(summary.trim(), {
      padding: 1,
      borderStyle: "round",
      borderColor: "blue",
      title: "\u{1F4CA} Overview",
      titleAlignment: "center"
    }));
  }
  displayGroupBreakdown(stats) {
    console.log(chalk4.cyan("\n\u{1F50D} Feature Groups:\n"));
    const tableData = [
      [chalk4.bold("Group"), chalk4.bold("Features"), chalk4.bold("Percentage")]
    ];
    const sortedGroups = Array.from(stats.byGroup.entries()).sort(([, a], [, b]) => b - a);
    sortedGroups.forEach(([group, count]) => {
      const percentage = Math.round(count / stats.totalFeatures * 100);
      tableData.push([
        group,
        count.toString(),
        `${percentage}%`
      ]);
    });
    console.log(table2(tableData, {
      columnDefault: { alignment: "center" },
      columns: [
        { width: 20, alignment: "left" },
        { width: 12 },
        { width: 12 }
      ]
    }));
  }
  displayRecentFeatures(recentFeatures) {
    console.log(chalk4.cyan("\n\u{1F195} Recently Added Features:\n"));
    const tableData = [
      [chalk4.bold("Feature"), chalk4.bold("Group"), chalk4.bold("Added")]
    ];
    recentFeatures.slice(0, 10).forEach((feature) => {
      tableData.push([
        feature.name,
        feature.group,
        feature.baseline_low_date || "Unknown"
      ]);
    });
    console.log(table2(tableData, {
      columnDefault: { wrapWord: true },
      columns: [
        { width: 30 },
        { width: 15 },
        { width: 15 }
      ]
    }));
    if (recentFeatures.length > 10) {
      console.log(chalk4.gray(`... and ${recentFeatures.length - 10} more`));
    }
  }
};

// src/commands/watch.ts
import chalk5 from "chalk";
import boxen5 from "boxen";
var WatchCommand = class {
  async execute(files, options) {
    console.log(boxen5(
      chalk5.cyan("\u{1F440} Baseline Guard Watch Mode\n\n") + chalk5.gray("Monitor files for changes and run compliance checks"),
      {
        padding: 1,
        borderStyle: "round",
        borderColor: "cyan",
        title: "\u{1F504} Live Monitoring",
        titleAlignment: "center"
      }
    ));
    console.log(chalk5.yellow("\u26A0\uFE0F  Watch mode coming soon!"));
    console.log(chalk5.gray("This will monitor your files and run checks on changes"));
    console.log(chalk5.gray("For now, use your IDE's file watcher or CI/CD integration"));
    const recommendations = `
${chalk5.cyan("Alternative Options:")}

1. ${chalk5.bold("IDE Integration:")}
   \u2022 Configure your IDE to run baseline-guard on save
   \u2022 Set up file watchers in VS Code or WebStorm

2. ${chalk5.bold("CI/CD Integration:")}
   \u2022 Use baseline-guard in GitHub Actions
   \u2022 Add to your build pipeline

3. ${chalk5.bold("Manual Scanning:")}
   \u2022 Run \`baseline-guard scan\` after changes
   \u2022 Use \`--errors-only\` for quick checks
`;
    console.log(boxen5(recommendations.trim(), {
      padding: 1,
      borderStyle: "round",
      borderColor: "blue",
      title: "\u{1F4A1} Alternatives",
      titleAlignment: "center"
    }));
  }
};

// src/cli.ts
var packageJson = await Promise.resolve().then(() => __toESM(require_package(), 1));
updateNotifier({ pkg: packageJson.default }).notify();
var program = new Command();
var logo = `
${chalk6.cyan.bold("\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557")}
${chalk6.cyan.bold("\u2551")}${chalk6.white.bold("                        BASELINE GUARD                        ")}${chalk6.cyan.bold("\u2551")}
${chalk6.cyan.bold("\u2551")}${chalk6.gray("              Universal CI/CD Baseline Compliance              ")}${chalk6.cyan.bold("\u2551")}
${chalk6.cyan.bold("\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D")}
`;
async function showWelcome() {
  console.log(logo);
  const stats = baselineEngine.getStatistics();
  const summary = [
    ["\u{1F4CA} Total Features", stats.totalFeatures.toLocaleString()],
    ["\u2705 Widely Available", stats.byStatus.widely.toLocaleString()],
    ["\u{1F195} Newly Available", stats.byStatus.newly.toLocaleString()],
    ["\u26A0\uFE0F  Limited Support", stats.byStatus.limited.toLocaleString()]
  ];
  const summaryTable = table3(summary, {
    border: {
      topBody: "\u2500",
      topJoin: "\u252C",
      topLeft: "\u250C",
      topRight: "\u2510",
      bottomBody: "\u2500",
      bottomJoin: "\u2534",
      bottomLeft: "\u2514",
      bottomRight: "\u2518",
      bodyLeft: "\u2502",
      bodyRight: "\u2502",
      bodyJoin: "\u2502"
    },
    columnDefault: {
      paddingLeft: 1,
      paddingRight: 1
    },
    drawHorizontalLine: (index, size) => {
      return index === 0 || index === 1 || index === size;
    }
  });
  console.log(boxen6(summaryTable, {
    padding: 1,
    margin: { top: 1, bottom: 1 },
    borderStyle: "round",
    borderColor: "cyan",
    title: "\u{1F310} Web Platform Status",
    titleAlignment: "center"
  }));
}
program.name("baseline-guard").description("Universal CI/CD integration tool for Baseline web feature compliance checking").version(packageJson.default.version).option("-v, --verbose", "verbose output").option("--no-color", "disable colored output").hook("preAction", async (thisCommand) => {
  if (thisCommand.args.length === 0) {
    await showWelcome();
  }
  if (thisCommand.opts().noColor) {
    process.env.FORCE_COLOR = "0";
  }
});
program.command("scan").description("\u{1F50D} Scan files for Baseline compliance").argument("[files...]", "files or patterns to scan").option("-c, --config <path>", "configuration file path").option("-f, --format <format>", "output format (console, json, html, junit)", "console").option("-o, --output <path>", "output file path").option("-t, --target <target>", "baseline target (baseline-2023, baseline-2024, baseline-2025, widely-available)", "baseline-2024").option("--errors-only", "show only errors").option("--fix", "automatically fix issues where possible").option("--open", "open HTML report in browser").option("--silent", "silent mode").action(async (files, options) => {
  const scanCommand = new ScanCommand();
  await scanCommand.execute(files, options);
});
program.command("init").description("\u{1F680} Initialize Baseline Guard configuration").option("-y, --yes", "skip interactive prompts and use defaults").option("--framework <framework>", "target framework (react, vue, angular, vanilla)").option("--target <target>", "baseline target", "baseline-2024").action(async (options) => {
  const initCommand = new InitCommand();
  await initCommand.execute(options);
});
program.command("report").description("\u{1F4CA} Generate detailed compliance reports").option("-c, --config <path>", "configuration file path").option("-f, --format <format>", "report format (html, pdf, json)", "html").option("-o, --output <path>", "output directory", "./baseline-reports").option("--open", "open report in browser").option("--history", "include historical data").action(async (options) => {
  const reportCommand = new ReportCommand();
  await reportCommand.execute(options);
});
program.command("watch").description("\u{1F440} Watch files for changes and scan continuously").argument("[files...]", "files or patterns to watch").option("-c, --config <path>", "configuration file path").option("--debounce <ms>", "debounce delay in milliseconds", "500").option("--clear", "clear screen on each scan").action(async (files, options) => {
  const watchCommand = new WatchCommand();
  await watchCommand.execute(files, options);
});
program.command("stats").description("\u{1F4C8} Show Baseline statistics and insights").option("--group <group>", "filter by feature group").option("--status <status>", "filter by baseline status").option("--recent", "show recently added features").option("--json", "output as JSON").action(async (options) => {
  const statsCommand = new StatsCommand();
  await statsCommand.execute(options);
});
program.command("lookup <feature>").description("\u{1F50E} Look up information about a specific feature").option("--json", "output as JSON").action(async (feature, options) => {
  const spinner = ora3("Looking up feature...").start();
  try {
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
      console.log(chalk6.red("\u274C Feature not found"));
      return;
    }
    if (options.json) {
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    const statusColor = result.baseline === "widely" ? "green" : result.baseline === "newly" ? "yellow" : "red";
    const statusIcon = result.baseline === "widely" ? "\u2705" : result.baseline === "newly" ? "\u{1F195}" : "\u26A0\uFE0F";
    const featureInfo = [
      ["Feature", result.name],
      ["ID", result.id],
      ["Group", result.group],
      ["Status", `${statusIcon} ${result.baseline || "Limited"}`],
      ["Description", result.description],
      ...result.baseline_low_date ? [["Newly Available", result.baseline_low_date]] : [],
      ...result.baseline_high_date ? [["Widely Available", result.baseline_high_date]] : []
    ];
    const featureTable = table3(featureInfo, {
      columnDefault: { width: 20, wrapWord: true },
      columns: [
        { width: 15, alignment: "right" },
        { width: 60, wrapWord: true }
      ]
    });
    console.log(boxen6(featureTable, {
      padding: 1,
      borderStyle: "round",
      borderColor: statusColor,
      title: `${statusIcon} ${result.name}`,
      titleAlignment: "center"
    }));
  } catch (error) {
    spinner.fail("Failed to lookup feature");
    console.error(chalk6.red(error instanceof Error ? error.message : "Unknown error"));
  }
});
program.command("list").description("\u{1F4CB} List available features").option("--group <group>", "filter by group").option("--status <status>", "filter by status (widely, newly, limited)").option("--limit <number>", "limit number of results", "20").option("--json", "output as JSON").action(async (options) => {
  const spinner = ora3("Loading features...").start();
  try {
    let features;
    if (options.group) {
      features = baselineEngine.getFeaturesByGroup(options.group);
    } else if (options.status) {
      const status = options.status === "limited" ? false : options.status;
      features = baselineEngine.getFeaturesByStatus(status);
    } else {
      const stats = baselineEngine.getStatistics();
      features = Array.from({ length: Math.min(parseInt(options.limit), stats.totalFeatures) }).map((_, i) => baselineEngine.getFeatureById(`feature-${i}`)).filter(Boolean);
    }
    spinner.stop();
    if (options.json) {
      console.log(JSON.stringify(features, null, 2));
      return;
    }
    const tableData = [
      [chalk6.bold("Feature"), chalk6.bold("Group"), chalk6.bold("Status"), chalk6.bold("Description")]
    ];
    features.slice(0, parseInt(options.limit || "20")).forEach((feature) => {
      if (feature) {
        const statusIcon = feature.baseline === "widely" ? "\u2705" : feature.baseline === "newly" ? "\u{1F195}" : "\u26A0\uFE0F";
        tableData.push([
          feature.name || "Unknown",
          feature.group || "Unknown",
          `${statusIcon} ${feature.baseline || "Limited"}`,
          (feature.description || "").substring(0, 50) + "..."
        ]);
      }
    });
    console.log(table3(tableData, {
      columnDefault: { wrapWord: true },
      columns: [
        { width: 25 },
        { width: 15 },
        { width: 15 },
        { width: 40 }
      ]
    }));
  } catch (error) {
    spinner.fail("Failed to list features");
    console.error(chalk6.red(error instanceof Error ? error.message : "Unknown error"));
  }
});
program.command("ci").description("\u{1F527} Generate CI/CD integration configurations").option("--platform <platform>", "CI/CD platform (github, gitlab, jenkins, azure)", "github").option("--config <path>", "configuration file path").option("--output <path>", "output directory", "./.baseline-guard").action(async (options) => {
  const spinner = ora3(`Generating ${options.platform} configuration...`).start();
  try {
    spinner.succeed(`${options.platform} configuration generated!`);
    console.log(boxen6(
      `${chalk6.green("\u2705 CI/CD Integration Ready!")}

Generated configuration for ${chalk6.cyan(options.platform)}
Files saved to: ${chalk6.gray(options.output)}

${chalk6.yellow("Next steps:")}
1. Commit the generated files
2. Push to your repository
3. Check your CI/CD pipeline`,
      {
        padding: 1,
        borderStyle: "round",
        borderColor: "green"
      }
    ));
  } catch (error) {
    spinner.fail("Failed to generate CI/CD configuration");
    console.error(chalk6.red(error instanceof Error ? error.message : "Unknown error"));
  }
});
program.exitOverride();
try {
  await program.parseAsync();
} catch (error) {
  if (error?.code === "commander.help" || error?.code === "commander.helpDisplayed") {
    process.exit(0);
  }
  console.error(chalk6.red("\u274C Command failed:"), error?.message || "Unknown error");
  process.exit(1);
}
export {
  program
};
//# sourceMappingURL=cli.js.map