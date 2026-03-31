# 📝 Project Scratchpad

[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/noel-regis.project-scratchpad?color=blue&label=Marketplace&logo=visual-studio-code)](https://marketplace.visualstudio.com/items?itemName=noel-regis.project-scratchpad)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Project Scratchpad** is a beautifully designed VS Code extension that gives you a dedicated space for notes and code snippets without cluttering your source files. Tired of creating `temp.txt` files? This is for you.

---

## 🌟 Why Project Scratchpad?

Maintaining context while jumping between files is hard. **Project Scratchpad** provides a standardized, context-aware environment for your thoughts, tasks, and code references.

### 🏠 Two Layers of Context
*   **🌍 Public (Project-Specific)**: Created inside `.vscode/scratchpad-public.md`. Perfect for team-shared TODOs, architectural diagrams, and useful links. Commit it to Git to keep the whole team in sync!
*   **🔒 Private (Global)**: Stored securely in your VS Code global storage. Useful for personal reminders, API keys (don't share these!), and notes that you want to carry from project to project.

---

## ✨ Cutting-Edge Features

### ⚡ Instant Capture
Highlight any code block, right-click, and select **"Send to Scratchpad"**. The extension automatically:
1.  Wraps the code in a clean Markdown block.
2.  Adds a **timestamp** of when it was captured.
3.  Includes a **reference link** to the source file for easy navigation.

### 📂 Integrated Sidebar Explorer
Access your scratchpads directly from the Activity Bar. A dedicated icon gives you a tree-view of your files for quick switching and management.

### 🛰️ Status Bar Quick-Menu
A dedicated icon in the status bar (bottom right) provides a one-click menu to jump between your active scratchpads.

---

## ⌨️ Productivity Shortcuts

| Action | Shortcut (Win/Linux) | Shortcut (Mac) |
| :--- | :--- | :--- |
| **Open Public Scratchpad** | `Ctrl + Alt + P` | `Cmd + Alt + P` |
| **Open Private Scratchpad** | `Ctrl + Alt + G` | `Cmd + Alt + G` |

---

## 🛠️ Developer Setup

If you'd like to contribute or customize the extension:

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/noelregis718/Project-Scratchpad.git
    ```
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Launch Extension**:
    Press `F5` to open a new window with the extension running.

---

## 🏗️ Tech Stack

- **Core**: TypeScript & VS Code Metadata API.
- **Organization**: Markdown-based file system.
- **UI**: VS Code Theme-aware Tree Data Providers.

---

## 🤝 Community & Support

- **Bugs/Features**: Please [open an issue](https://github.com/noelregis718/Project-Scratchpad/issues).
- **Author**: [Noel Regis](https://github.com/noelregis718)
- **License**: [MIT](LICENSE)

---

*Made with ❤️ for developers who love to stay organized.*
