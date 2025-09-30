import * as vscode from 'vscode';

export class DiagnosticManager {
    private diagnosticCollection: vscode.DiagnosticCollection;
    private fileCount: number = 0;

    constructor() {
        this.diagnosticCollection = vscode.languages.createDiagnosticCollection('baseline-guard');
    }

    updateDiagnostics(uri: vscode.Uri, diagnostics: vscode.Diagnostic[]): void {
        this.diagnosticCollection.set(uri, diagnostics);
        
        // Update file count
        this.updateFileCount();
    }

    clear(): void {
        this.diagnosticCollection.clear();
        this.fileCount = 0;
    }

    dispose(): void {
        this.diagnosticCollection.dispose();
    }

    getFileCount(): number {
        return this.fileCount;
    }

    private updateFileCount(): void {
        this.fileCount = 0;
        this.diagnosticCollection.forEach(() => {
            this.fileCount++;
        });
    }

    getAllDiagnostics(): { [uri: string]: vscode.Diagnostic[] } {
        const result: { [uri: string]: vscode.Diagnostic[] } = {};
        
        this.diagnosticCollection.forEach((uri, diagnostics) => {
            result[uri.toString()] = diagnostics;
        });
        
        return result;
    }
}