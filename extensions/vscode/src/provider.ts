import * as vscode from 'vscode';

export class BaselineGuardProvider implements vscode.TreeDataProvider<ComplianceItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<ComplianceItem | undefined | null | void> = new vscode.EventEmitter<ComplianceItem | undefined | null | void>();
    readonly onDidChangeTreeData: vscode.Event<ComplianceItem | undefined | null | void> = this._onDidChangeTreeData.event;

    constructor(private context: vscode.ExtensionContext) {}

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: ComplianceItem): vscode.TreeItem {
        return element;
    }

    getChildren(element?: ComplianceItem): Thenable<ComplianceItem[]> {
        if (!element) {
            return Promise.resolve(this.getRootItems());
        }

        if (element.contextValue === 'category') {
            return Promise.resolve(this.getCategoryItems(element.label as string));
        }

        return Promise.resolve([]);
    }

    private getRootItems(): ComplianceItem[] {
        return [
            new ComplianceItem(
                'Compliance Summary',
                vscode.TreeItemCollapsibleState.Expanded,
                'summary',
                '🛡️'
            ),
            new ComplianceItem(
                'Issues by Category',
                vscode.TreeItemCollapsibleState.Expanded,
                'category',
                '📋'
            ),
            new ComplianceItem(
                'Recent Scans',
                vscode.TreeItemCollapsibleState.Collapsed,
                'scans',
                '🕒'
            )
        ];
    }

    private getCategoryItems(category: string): ComplianceItem[] {
        if (category === 'Issues by Category') {
            return [
                new ComplianceItem('HTML Issues', vscode.TreeItemCollapsibleState.None, 'issue', '🟨', '3 warnings'),
                new ComplianceItem('CSS Issues', vscode.TreeItemCollapsibleState.None, 'issue', '🟨', '2 warnings'),
                new ComplianceItem('JavaScript Issues', vscode.TreeItemCollapsibleState.None, 'issue', '🟥', '1 error'),
                new ComplianceItem('TypeScript Issues', vscode.TreeItemCollapsibleState.None, 'issue', '🟩', '0 issues')
            ];
        }

        if (category === 'Recent Scans') {
            return [
                new ComplianceItem('Workspace Scan', vscode.TreeItemCollapsibleState.None, 'scan', '✅', 'Completed'),
                new ComplianceItem('index.html', vscode.TreeItemCollapsibleState.None, 'scan', '⚠️', '2 warnings'),
                new ComplianceItem('main.js', vscode.TreeItemCollapsibleState.None, 'scan', '❌', '1 error')
            ];
        }

        return [];
    }
}

export class ComplianceItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        public readonly collapsibleState: vscode.TreeItemCollapsibleState,
        public readonly contextValue: string,
        public readonly iconPath?: string,
        public readonly description?: string
    ) {
        super(label, collapsibleState);
        this.tooltip = `${this.label}: ${this.description || 'No description'}`;
        this.description = description;
    }
}