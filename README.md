# 📝 Project Scratchpad

**Project Scratchpad** is a developer-centric VS Code extension designed to streamline how you take notes, track TODOs, and capture code snippets without ever leaving your editor. 

It provides two distinct layers of organization: **Public (Project-specific)** and **Private (Global)**.

---

## ✨ Key Features

### 🌍 Public Scratchpad (Project-Specific)
*   **Location**: Automatically creates a `.vscode/scratchpad-public.md` in your current workspace.
*   **Use Case**: Perfect for project-level TODO lists, architectural notes, and shared team links.
*   **Collaboration**: Since it's stored in `.vscode`, it can be committed to Git, allowing your team to stay synced on project-specific context.

### 🔒 Private Scratchpad (Global)
*   **Location**: Stored in VS Code's Global Storage (outside your project).
*   **Use Case**: Ideal for personal notes, sensitive vault information, and snippets you want to carry across every project you work on.
*   **Privacy**: These notes never leave your machine and are never committed to your project repository.

### ⚡ Quick Capture
*   **Send Selection**: Highlight any code and right-click to "Send to Scratchpad."
*   **Smart Headers**: Automatically appends snippets with a timestamp and a reference link to the source file they came from.

### 📂 Dedicated Explorer
*   Accessible from the **Activity Bar** (note icon).
*   One-click access to jump between your Public and Private scratchpad files.

---

## ⌨️ Shortcuts & Commands

| Feature | Keybinding (Win/Linux) | Keybinding (Mac) |
| :--- | :--- | :--- |
| **Open Public Scratchpad** | `Ctrl + Alt + P` | `Cmd + Alt + P` |
| **Open Private Scratchpad** | `Ctrl + Alt + G` | `Cmd + Alt + G` |

> [!TIP]
> Use the **Scratchpad Status Bar** item (bottom right) for a quick selection menu if you prefer using the mouse!

---

## 🛠️ Installation & Setup

1.  Open **VS Code**.
2.  Go to the **Extensions** view (`Ctrl+Shift+X`).
3.  Search for **Project Scratchpad**.
4.  Click **Install**.

### For Developers (Local Setup)
If you want to contribute or build from source:
```bash
# Clone the repository
git clone https://github.com/noelregis/project-scratchpad.git

# Install dependencies
npm install

# Run the extension (Press F5 in VS Code)
```

---

## 🏗️ Technical Architecture

*   **Logic**: Written in **TypeScript**.
*   **Storage**: 
    *   **Public**: Uses `vscode.workspace.fs` to manage files within the workspace.
    *   **Private**: Leverages `context.globalStorageUri` for persistent, non-workspace storage.
*   **UI**: Implements `vscode.TreeDataProvider` for the side-bar explorer and `vscode.StatusBarItem` for quick access.

---

## 🤝 Contributing & Support

Contributions are welcome! If you have ideas for new features or find a bug, please open an issue or submit a pull request.

**Author**: [Noel Regis](https://github.com/noelregis)
**License**: MIT
