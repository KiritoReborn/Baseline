import * as vscode from 'vscode';

export class BaselineGuardWebviewProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'baseline-guard.reportView';

    private _view?: vscode.WebviewView;

    constructor(private readonly _extensionUri: vscode.Uri) {}

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        webviewView.webview.html = this.getHtmlForWebview(webviewView.webview);
    }

    public updateResults() {
        if (this._view) {
            this._view.webview.postMessage({ type: 'updateResults' });
        }
    }

    public getReportHtml(): string {
        return this.getFullReportHtml();
    }

    private getHtmlForWebview(webview: vscode.Webview): string {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Baseline Guard</title>
    <style>
        body {
            font-family: var(--vscode-font-family);
            font-size: var(--vscode-font-size);
            color: var(--vscode-foreground);
            background-color: var(--vscode-editor-background);
            margin: 0;
            padding: 16px;
        }
        
        .header {
            text-align: center;
            margin-bottom: 24px;
        }
        
        .shield-icon {
            font-size: 48px;
            margin-bottom: 8px;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-bottom: 24px;
        }
        
        .stat-card {
            background: var(--vscode-badge-background);
            border: 1px solid var(--vscode-widget-border);
            border-radius: 4px;
            padding: 12px;
            text-align: center;
        }
        
        .stat-value {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 4px;
        }
        
        .stat-label {
            font-size: 12px;
            opacity: 0.8;
        }
        
        .action-buttons {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        
        .btn {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
        }
        
        .btn:hover {
            background: var(--vscode-button-hoverBackground);
        }
        
        .btn-secondary {
            background: var(--vscode-button-secondaryBackground);
            color: var(--vscode-button-secondaryForeground);
        }
        
        .recent-issues {
            margin-top: 24px;
        }
        
        .issue-item {
            display: flex;
            align-items: center;
            padding: 8px;
            border-left: 3px solid var(--vscode-editorWarning-foreground);
            background: var(--vscode-editor-background);
            margin-bottom: 8px;
            font-size: 12px;
        }
        
        .issue-icon {
            margin-right: 8px;
        }
        
        .progress-bar {
            width: 100%;
            height: 8px;
            background: var(--vscode-progressBar-background);
            border-radius: 4px;
            overflow: hidden;
            margin: 16px 0;
        }
        
        .progress-fill {
            height: 100%;
            background: var(--vscode-progressBar-background);
            width: 75%;
            transition: width 0.3s ease;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="shield-icon">🛡️</div>
        <h2>Baseline Guard</h2>
    </div>
    
    <div class="stats-grid">
        <div class="stat-card">
            <div class="stat-value" id="compliance-score">75%</div>
            <div class="stat-label">Compliance Score</div>
        </div>
        <div class="stat-card">
            <div class="stat-value" id="issue-count">6</div>
            <div class="stat-label">Total Issues</div>
        </div>
        <div class="stat-card">
            <div class="stat-value" id="files-scanned">42</div>
            <div class="stat-label">Files Scanned</div>
        </div>
        <div class="stat-card">
            <div class="stat-value" id="last-scan">2m ago</div>
            <div class="stat-label">Last Scan</div>
        </div>
    </div>
    
    <div class="progress-bar">
        <div class="progress-fill" id="progress-fill"></div>
    </div>
    
    <div class="action-buttons">
        <button class="btn" onclick="scanWorkspace()">🔍 Scan Workspace</button>
        <button class="btn btn-secondary" onclick="scanCurrentFile()">📄 Scan Current File</button>
        <button class="btn btn-secondary" onclick="showFullReport()">📊 View Full Report</button>
        <button class="btn btn-secondary" onclick="configure()">⚙️ Configure</button>
    </div>
    
    <div class="recent-issues">
        <h3>Recent Issues</h3>
        <div class="issue-item">
            <span class="issue-icon">⚠️</span>
            <span>font element is deprecated in index.html:24</span>
        </div>
        <div class="issue-item">
            <span class="issue-icon">⚠️</span>
            <span>document.write() usage in main.js:45</span>
        </div>
        <div class="issue-item">
            <span class="issue-icon">❌</span>
            <span>var declaration in utils.js:12</span>
        </div>
    </div>
    
    <script>
        const vscode = acquireVsCodeApi();
        
        function scanWorkspace() {
            vscode.postMessage({ command: 'baseline-guard.scan' });
        }
        
        function scanCurrentFile() {
            vscode.postMessage({ command: 'baseline-guard.scanFile' });
        }
        
        function showFullReport() {
            vscode.postMessage({ command: 'baseline-guard.showReport' });
        }
        
        function configure() {
            vscode.postMessage({ command: 'baseline-guard.configure' });
        }
        
        // Listen for updates from extension
        window.addEventListener('message', event => {
            const message = event.data;
            
            switch (message.type) {
                case 'updateResults':
                    updateStats(message.data);
                    break;
            }
        });
        
        function updateStats(data) {
            if (data) {
                document.getElementById('compliance-score').textContent = data.complianceScore + '%';
                document.getElementById('issue-count').textContent = data.issueCount;
                document.getElementById('files-scanned').textContent = data.filesScanned;
                document.getElementById('last-scan').textContent = data.lastScan;
                
                const progressFill = document.getElementById('progress-fill');
                progressFill.style.width = data.complianceScore + '%';
            }
        }
    </script>
</body>
</html>`;
    }

    private getFullReportHtml(): string {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Baseline Guard - Full Report</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background: #f5f5f5;
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 12px;
            text-align: center;
            margin-bottom: 30px;
        }
        
        .shield-icon {
            font-size: 64px;
            margin-bottom: 16px;
        }
        
        .stats-overview {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .stat-card {
            background: white;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            text-align: center;
        }
        
        .stat-value {
            font-size: 36px;
            font-weight: bold;
            margin-bottom: 8px;
        }
        
        .compliance-score { color: #f39c12; }
        .error-count { color: #e74c3c; }
        .warning-count { color: #f39c12; }
        .file-count { color: #3498db; }
        
        .section {
            background: white;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 24px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        
        .section h2 {
            color: #2c3e50;
            border-bottom: 2px solid #ecf0f1;
            padding-bottom: 12px;
        }
        
        .issue-list {
            list-style: none;
            padding: 0;
        }
        
        .issue-item {
            display: flex;
            align-items: center;
            padding: 12px;
            border-left: 4px solid #f39c12;
            background: #fef9e7;
            margin-bottom: 12px;
            border-radius: 0 8px 8px 0;
        }
        
        .issue-item.error {
            border-left-color: #e74c3c;
            background: #fdedec;
        }
        
        .issue-icon {
            font-size: 24px;
            margin-right: 16px;
        }
        
        .issue-details {
            flex: 1;
        }
        
        .issue-file {
            font-weight: bold;
            color: #2980b9;
        }
        
        .issue-message {
            color: #7f8c8d;
            font-size: 14px;
            margin-top: 4px;
        }
        
        .chart-container {
            background: white;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 24px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        
        .progress-bar {
            width: 100%;
            height: 12px;
            background: #ecf0f1;
            border-radius: 6px;
            overflow: hidden;
            margin: 16px 0;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #e74c3c 0%, #f39c12 50%, #27ae60 100%);
            width: 75%;
            border-radius: 6px;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="shield-icon">🛡️</div>
        <h1>Baseline Guard Report</h1>
        <p>Complete compliance analysis for your project</p>
    </div>
    
    <div class="stats-overview">
        <div class="stat-card">
            <div class="stat-value compliance-score">75%</div>
            <div class="stat-label">Compliance Score</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: 75%"></div>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-value error-count">1</div>
            <div class="stat-label">Errors</div>
        </div>
        <div class="stat-card">
            <div class="stat-value warning-count">5</div>
            <div class="stat-label">Warnings</div>
        </div>
        <div class="stat-card">
            <div class="stat-value file-count">42</div>
            <div class="stat-label">Files Scanned</div>
        </div>
    </div>
    
    <div class="section">
        <h2>🚨 Critical Issues</h2>
        <ul class="issue-list">
            <li class="issue-item error">
                <span class="issue-icon">❌</span>
                <div class="issue-details">
                    <div class="issue-file">main.js:45:12</div>
                    <div class="issue-message">document.write() can harm performance and security</div>
                </div>
            </li>
        </ul>
    </div>
    
    <div class="section">
        <h2>⚠️ Warnings</h2>
        <ul class="issue-list">
            <li class="issue-item">
                <span class="issue-icon">⚠️</span>
                <div class="issue-details">
                    <div class="issue-file">index.html:24:8</div>
                    <div class="issue-message">font element is deprecated, use CSS instead</div>
                </div>
            </li>
            <li class="issue-item">
                <span class="issue-icon">⚠️</span>
                <div class="issue-details">
                    <div class="issue-file">styles.css:156:4</div>
                    <div class="issue-message">-webkit-appearance is not widely supported</div>
                </div>
            </li>
            <li class="issue-item">
                <span class="issue-icon">⚠️</span>
                <div class="issue-details">
                    <div class="issue-file">utils.js:12:5</div>
                    <div class="issue-message">Consider using let or const instead of var</div>
                </div>
            </li>
        </ul>
    </div>
    
    <div class="section">
        <h2>📊 Compliance Breakdown</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
            <div style="text-align: center; padding: 16px; background: #e8f5e8; border-radius: 8px;">
                <div style="font-size: 24px; font-weight: bold; color: #27ae60;">85%</div>
                <div>HTML Compliance</div>
            </div>
            <div style="text-align: center; padding: 16px; background: #fff3cd; border-radius: 8px;">
                <div style="font-size: 24px; font-weight: bold; color: #f39c12;">70%</div>
                <div>CSS Compliance</div>
            </div>
            <div style="text-align: center; padding: 16px; background: #f8d7da; border-radius: 8px;">
                <div style="font-size: 24px; font-weight: bold; color: #e74c3c;">60%</div>
                <div>JS Compliance</div>
            </div>
            <div style="text-align: center; padding: 16px; background: #d1ecf1; border-radius: 8px;">
                <div style="font-size: 24px; font-weight: bold; color: #3498db;">90%</div>
                <div>TS Compliance</div>
            </div>
        </div>
    </div>
    
    <div class="section">
        <h2>🎯 Recommendations</h2>
        <ul>
            <li>Replace deprecated HTML elements with modern CSS equivalents</li>
            <li>Update JavaScript to use modern ES6+ features</li>
            <li>Consider using CSS Grid and Flexbox for layouts</li>
            <li>Implement proper error handling for async operations</li>
        </ul>
    </div>
</body>
</html>`;
    }
}