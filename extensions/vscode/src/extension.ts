import * as vscode from 'vscode';
import { BaselineGuardProvider } from './provider';
import { BaselineGuardWebviewProvider } from './webview';
import { DiagnosticManager } from './diagnostics';

let baselineProvider: BaselineGuardProvider;
let diagnosticManager: DiagnosticManager;
let webviewProvider: BaselineGuardWebviewProvider;

export function activate(context: vscode.ExtensionContext) {
    console.log('🛡️ Baseline Guard extension is now active!');

    // Initialize providers
    baselineProvider = new BaselineGuardProvider(context);
    diagnosticManager = new DiagnosticManager();
    webviewProvider = new BaselineGuardWebviewProvider(context.extensionUri);

    // Register tree data provider
    vscode.window.registerTreeDataProvider('baseline-guard.complianceView', baselineProvider);

    // Register webview provider
    vscode.window.registerWebviewViewProvider('baseline-guard.reportView', webviewProvider);

    // Register commands
    const scanWorkspaceCommand = vscode.commands.registerCommand('baseline-guard.scan', async () => {
        await scanWorkspace();
    });

    const scanFileCommand = vscode.commands.registerCommand('baseline-guard.scanFile', async (uri?: vscode.Uri) => {
        const fileUri = uri || vscode.window.activeTextEditor?.document.uri;
        if (fileUri) {
            await scanFile(fileUri);
        }
    });

    const showReportCommand = vscode.commands.registerCommand('baseline-guard.showReport', async () => {
        await showReport();
    });

    const configureCommand = vscode.commands.registerCommand('baseline-guard.configure', async () => {
        await vscode.commands.executeCommand('workbench.action.openSettings', 'baseline-guard');
    });

    const clearDiagnosticsCommand = vscode.commands.registerCommand('baseline-guard.clearDiagnostics', () => {
        diagnosticManager.clear();
        vscode.window.showInformationMessage('🧹 Baseline Guard diagnostics cleared');
    });

    // Register file system watcher
    const watcher = vscode.workspace.createFileSystemWatcher('**/*.{html,css,js,ts}');
    
    watcher.onDidChange(async (uri) => {
        const config = vscode.workspace.getConfiguration('baseline-guard');
        if (config.get('autoScan', true)) {
            await scanFile(uri);
        }
    });

    watcher.onDidCreate(async (uri) => {
        const config = vscode.workspace.getConfiguration('baseline-guard');
        if (config.get('autoScan', true)) {
            await scanFile(uri);
        }
    });

    // Register configuration change listener
    const configListener = vscode.workspace.onDidChangeConfiguration((e) => {
        if (e.affectsConfiguration('baseline-guard')) {
            baselineProvider.refresh();
        }
    });

    // Auto-scan on startup if enabled
    const config = vscode.workspace.getConfiguration('baseline-guard');
    if (config.get('enabled', true) && config.get('autoScan', true)) {
        setTimeout(() => scanWorkspace(), 2000); // Delay to let workspace load
    }

    // Add to subscriptions
    context.subscriptions.push(
        scanWorkspaceCommand,
        scanFileCommand,
        showReportCommand,
        configureCommand,
        clearDiagnosticsCommand,
        watcher,
        configListener
    );

    // Set context for when clause
    vscode.commands.executeCommand('setContext', 'baseline-guard.enabled', true);
}

export function deactivate() {
    diagnosticManager?.dispose();
}

async function scanWorkspace(): Promise<void> {
    const config = vscode.workspace.getConfiguration('baseline-guard');
    if (!config.get('enabled', true)) {
        vscode.window.showWarningMessage('Baseline Guard is disabled');
        return;
    }

    if (!vscode.workspace.workspaceFolders) {
        vscode.window.showErrorMessage('No workspace folder open');
        return;
    }

    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: '🛡️ Scanning workspace with Baseline Guard...',
        cancellable: true
    }, async (progress, token) => {
        try {
            progress.report({ increment: 0 });

            // Find all relevant files
            const files = await vscode.workspace.findFiles(
                '**/*.{html,css,js,ts}',
                '**/node_modules/**'
            );

            if (token.isCancellationRequested) {
                return;
            }

            progress.report({ increment: 20, message: `Found ${files.length} files` });

            // Clear previous diagnostics
            diagnosticManager.clear();

            // Scan files in batches
            const batchSize = 10;
            for (let i = 0; i < files.length; i += batchSize) {
                if (token.isCancellationRequested) {
                    break;
                }

                const batch = files.slice(i, i + batchSize);
                await Promise.all(batch.map(file => scanFile(file, false)));

                const progressPercent = Math.floor(((i + batchSize) / files.length) * 60) + 20;
                progress.report({ 
                    increment: 0, 
                    message: `Scanned ${Math.min(i + batchSize, files.length)}/${files.length} files`
                });
            }

            progress.report({ increment: 80, message: 'Updating results...' });

            // Refresh providers
            baselineProvider.refresh();
            webviewProvider.updateResults();

            progress.report({ increment: 100, message: 'Complete!' });

            vscode.window.showInformationMessage(
                `🛡️ Baseline Guard scan complete! Found issues in ${diagnosticManager.getFileCount()} files`
            );

        } catch (error) {
            vscode.window.showErrorMessage(`Baseline Guard scan failed: ${error}`);
        }
    });
}

async function scanFile(uri: vscode.Uri, showProgress: boolean = true): Promise<void> {
    const config = vscode.workspace.getConfiguration('baseline-guard');
    if (!config.get('enabled', true)) {
        return;
    }

    // Check exclude patterns
    const excludePatterns = config.get<string[]>('excludePatterns', []);
    const relativePath = vscode.workspace.asRelativePath(uri);
    
    for (const pattern of excludePatterns) {
        if (relativePath.includes(pattern.replace(/\*\*/g, '').replace(/\*/g, ''))) {
            return;
        }
    }

    const scanFunction = async () => {
        try {
            const document = await vscode.workspace.openTextDocument(uri);
            const text = document.getText();
            
            // Run baseline guard analysis (mock implementation)
            const issues = await analyzeDocument(document);
            
            // Update diagnostics
            diagnosticManager.updateDiagnostics(uri, issues);
            
            // Refresh providers
            baselineProvider.refresh();
            webviewProvider.updateResults();
            
        } catch (error) {
            console.error(`Failed to scan file ${uri.fsPath}:`, error);
        }
    };

    if (showProgress) {
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Window,
            title: `🔍 Scanning ${vscode.workspace.asRelativePath(uri)}...`
        }, scanFunction);
    } else {
        await scanFunction();
    }
}

async function analyzeDocument(document: vscode.TextDocument): Promise<vscode.Diagnostic[]> {
    // Mock implementation - in real extension, this would call baseline-guard CLI
    const diagnostics: vscode.Diagnostic[] = [];
    const text = document.getText();
    const lines = text.split('\n');
    
    // Example: Check for deprecated HTML features
    const deprecatedFeatures = [
        { pattern: /<font[^>]*>/gi, message: 'font element is deprecated, use CSS instead' },
        { pattern: /<center[^>]*>/gi, message: 'center element is deprecated, use CSS text-align' },
        { pattern: /document\.write\(/gi, message: 'document.write() can harm performance and security' },
        { pattern: /var\s+/gi, message: 'Consider using let or const instead of var' }
    ];
    
    for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
        const line = lines[lineIndex];
        
        for (const feature of deprecatedFeatures) {
            let match;
            while ((match = feature.pattern.exec(line)) !== null) {
                const range = new vscode.Range(
                    lineIndex,
                    match.index,
                    lineIndex,
                    match.index + match[0].length
                );
                
                const diagnostic = new vscode.Diagnostic(
                    range,
                    `Baseline compliance issue: ${feature.message}`,
                    vscode.DiagnosticSeverity.Warning
                );
                
                diagnostic.source = 'Baseline Guard';
                diagnostic.code = 'baseline-compliance';
                
                diagnostics.push(diagnostic);
            }
        }
    }
    
    return diagnostics;
}

async function showReport(): Promise<void> {
    const panel = vscode.window.createWebviewPanel(
        'baseline-guard-report',
        '🛡️ Baseline Guard Report',
        vscode.ViewColumn.One,
        {
            enableScripts: true,
            retainContextWhenHidden: true
        }
    );

    panel.webview.html = webviewProvider.getReportHtml();
}