import * as vscode from 'vscode';
import * as path from 'path';
import { ScratchpadProvider } from './scratchpadProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('Project Scratchpad is now active!');

    // Initialize Tree View
    const scratchpadProvider = new ScratchpadProvider();
    vscode.window.registerTreeDataProvider('scratchpadExplorer', scratchpadProvider);

    // Register Public Scratchpad Command
    let openPublic = vscode.commands.registerCommand('project-scratchpad.openPublic', async () => {
        const uri = await getPublicUri();
        if (uri) {
            await ensureFileExists(uri, `# 📝 Public Project Scratchpad\n\n## To-Do List\n- [ ] \n\n## Notes\n\n## Links\n`);
            const doc = await vscode.workspace.openTextDocument(uri);
            await vscode.window.showTextDocument(doc);
        }
    });

    // Register Private Scratchpad Command
    let openPrivate = vscode.commands.registerCommand('project-scratchpad.openPrivate', async () => {
        const uri = await getPrivateUri(context);
        await ensureFileExists(uri, `# 🔒 Private Global Scratchpad\n\n## Personal To-Do\n- [ ] \n\n## Private Notes\n\n## Vault\n`);
        const doc = await vscode.workspace.openTextDocument(uri);
        await vscode.window.showTextDocument(doc);
    });

    // Send Selection to Public
    let sendToPublic = vscode.commands.registerCommand('project-scratchpad.sendToPublic', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const selection = editor.document.getText(editor.selection);
        if (!selection) {
            vscode.window.showInformationMessage('No text selected to send.');
            return;
        }

        const uri = await getPublicUri();
        if (uri) {
            await appendWithTimestamp(uri, selection, editor.document.fileName);
            vscode.window.showInformationMessage('Selection sent to Public Scratchpad!');
        }
    });

    // Send Selection to Private
    let sendToPrivate = vscode.commands.registerCommand('project-scratchpad.sendToPrivate', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const selection = editor.document.getText(editor.selection);
        if (!selection) return;

        const uri = await getPrivateUri(context);
        await appendWithTimestamp(uri, selection, editor.document.fileName);
        vscode.window.showInformationMessage('Selection sent to Private Scratchpad!');
    });

    // Create Status Bar Item
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.command = 'project-scratchpad.showMenu';
    statusBarItem.text = '$(note) Scratchpad';
    statusBarItem.tooltip = 'Open Project or Global Scratchpad';
    statusBarItem.show();

    // Register Menu Command for Status Bar
    let showMenu = vscode.commands.registerCommand('project-scratchpad.showMenu', async () => {
        const choice = await vscode.window.showQuickPick(
            [
                { label: '$(globe) Open Public Scratchpad', detail: 'Project-specific notes (Shared)', id: 'public' },
                { label: '$(lock) Open Private Scratchpad', detail: 'Personal notes (Local Only)', id: 'private' }
            ],
            { placeHolder: 'Select a Scratchpad to open' }
        );

        if (choice?.id === 'public') {
            vscode.commands.executeCommand('project-scratchpad.openPublic');
        } else if (choice?.id === 'private') {
            vscode.commands.executeCommand('project-scratchpad.openPrivate');
        }
    });

    context.subscriptions.push(openPublic, openPrivate, showMenu, statusBarItem, sendToPublic, sendToPrivate);
}

async function getPublicUri(): Promise<vscode.Uri | undefined> {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
        vscode.window.showErrorMessage('Please open a folder to use the Public Scratchpad.');
        return undefined;
    }
    const projectRoot = workspaceFolders[0].uri;
    const vscodeFolder = vscode.Uri.joinPath(projectRoot, '.vscode');
    return vscode.Uri.joinPath(vscodeFolder, 'scratchpad-public.md');
}

async function getPrivateUri(context: vscode.ExtensionContext): Promise<vscode.Uri> {
    return vscode.Uri.joinPath(context.globalStorageUri, 'scratchpad-private.md');
}

async function ensureFileExists(uri: vscode.Uri, template: string) {
    try {
        await vscode.workspace.fs.stat(uri);
    } catch {
        // Ensure parent directory exists
        const parent = vscode.Uri.joinPath(uri, '..');
        await vscode.workspace.fs.createDirectory(parent);
        await vscode.workspace.fs.writeFile(uri, Buffer.from(template));
    }
}

async function appendWithTimestamp(uri: vscode.Uri, content: string, sourceFile: string) {
    await ensureFileExists(uri, `# Scratchpad\n\n`);
    
    const date = new Date().toLocaleDateString(undefined, { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    });
    const timestampHeader = `\n## 📅 ${date}\n`;
    const snippetHeader = `\n> **Snippet from ${path.basename(sourceFile)}**\n\n\`\`\`\n${content}\n\`\`\`\n`;

    const uint8Array = await vscode.workspace.fs.readFile(uri);
    const existingContent = Buffer.from(uint8Array).toString('utf8');

    let finalContent = existingContent;
    if (!existingContent.includes(timestampHeader)) {
        finalContent += timestampHeader;
    }
    finalContent += snippetHeader;

    await vscode.workspace.fs.writeFile(uri, Buffer.from(finalContent));
}

export function deactivate() {}
