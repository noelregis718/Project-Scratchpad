import * as vscode from 'vscode';
import * as path from 'path';

export class ScratchpadProvider implements vscode.TreeDataProvider<ScratchpadItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<ScratchpadItem | undefined | void> = new vscode.EventEmitter<ScratchpadItem | undefined | void>();
    readonly onDidChangeTreeData: vscode.Event<ScratchpadItem | undefined | void> = this._onDidChangeTreeData.event;

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: ScratchpadItem): vscode.TreeItem {
        return element;
    }

    getChildren(element?: ScratchpadItem): Thenable<ScratchpadItem[]> {
        if (element) {
            return Promise.resolve([]);
        } else {
            return Promise.resolve([
                new ScratchpadItem(
                    'Project Scratchpad (Public)',
                    'Open workspace-specific notes',
                    vscode.TreeItemCollapsibleState.None,
                    {
                        command: 'project-scratchpad.openPublic',
                        title: 'Open Public Scratchpad'
                    },
                    'globe'
                ),
                new ScratchpadItem(
                    'Global Scratchpad (Private)',
                    'Open personal across-workspace notes',
                    vscode.TreeItemCollapsibleState.None,
                    {
                        command: 'project-scratchpad.openPrivate',
                        title: 'Open Private Scratchpad'
                    },
                    'lock'
                )
            ]);
        }
    }
}

class ScratchpadItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        private readonly descriptionText: string,
        public readonly collapsibleState: vscode.TreeItemCollapsibleState,
        public readonly command?: vscode.Command,
        public readonly iconName?: string
    ) {
        super(label, collapsibleState);
        this.tooltip = `${this.label}`;
        this.description = this.descriptionText;
        
        if (this.iconName) {
            this.iconPath = new vscode.ThemeIcon(this.iconName);
        }
    }

    contextValue = 'scratchpadItem';
}
