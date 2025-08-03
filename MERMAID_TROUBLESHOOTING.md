# VS Code Mermaid Troubleshooting Guide

## ✅ What I've Done

1. **Added Mermaid settings to VS Code** - Updated your `settings.json` with:
   - `"markdown.mermaid.enabled": true` - Enables Mermaid in markdown preview
   - `"markdown.preview.breaks": true` - Better markdown rendering
   - `"mermaid.theme": "default"` - Sets default theme

2. **Created test file** - `mermaid-test.md` to verify if Mermaid is working

3. **Verified extensions** - You have the correct extensions installed:
   - `vstirbu.vscode-mermaid-preview`
   - `mermaidchart.vscode-mermaid-chart`

## 🔧 Steps to Fix Mermaid Rendering

### Step 1: Reload VS Code Window
Press `Cmd+Shift+P` and type "Developer: Reload Window" to apply the new settings.

### Step 2: Test with the Test File
1. Open `mermaid-test.md` in VS Code
2. Press `Cmd+Shift+V` to open markdown preview
3. Or press `Cmd+K V` to open preview to the side

### Step 3: If Still Not Working, Try Alternative Extensions

#### Option A: Install Markdown Preview Enhanced (Most Reliable)
```bash
code --install-extension shd101wyy.markdown-preview-enhanced
```
Then use `Cmd+K V` to preview with this extension.

#### Option B: Install Mermaid Markdown Syntax Highlighting
```bash
code --install-extension bpruitt-goddard.mermaid-markdown-syntax-highlighting
```

#### Option C: Uninstall and Reinstall Current Extensions
```bash
# Uninstall
code --uninstall-extension vstirbu.vscode-mermaid-preview
code --uninstall-extension mermaidchart.vscode-mermaid-chart

# Reinstall
code --install-extension vstirbu.vscode-mermaid-preview
```

### Step 4: Check VS Code Version
Ensure VS Code is up to date:
```bash
code --version
```
Update if necessary: Help → Check for Updates

### Step 5: Alternative Preview Methods

#### Use Mermaid Live Editor (Browser)
1. Visit https://mermaid.live/
2. Paste your Mermaid code to verify it's valid

#### Use GitHub Preview
1. Push your README.md to GitHub
2. GitHub renders Mermaid diagrams natively

### Step 6: Nuclear Option - Reset VS Code Settings
If nothing works, backup and reset:
```bash
# Backup current settings
cp ~/Library/Application\ Support/Code/User/settings.json ~/settings.json.backup

# Remove problematic extensions folder
rm -rf ~/.vscode/extensions/vstirbu.vscode-mermaid-preview*
rm -rf ~/.vscode/extensions/mermaidchart.vscode-mermaid-chart*

# Reinstall extensions
code --install-extension shd101wyy.markdown-preview-enhanced
```

## 🎯 Most Likely Solution

Based on your situation, the **Markdown Preview Enhanced** extension is the most reliable solution:

1. Install it:
   ```bash
   code --install-extension shd101wyy.markdown-preview-enhanced
   ```

2. Open README.md

3. Press `Cmd+K V` to open enhanced preview

4. Right-click in the preview and select "Markdown Preview Enhanced: Open Preview to the Side"

This extension has built-in Mermaid support and doesn't rely on additional configuration.

## 📝 Verification

After following these steps, the diagrams in README.md should render properly. If you can see the diagrams in `mermaid-test.md` but not in README.md, then the issue might be with the specific Mermaid syntax in README.md (which we already fixed).

## Still Having Issues?

If none of these solutions work:
1. Check if you have any workspace-specific settings overriding global settings
2. Check for conflicting extensions
3. Try opening the project in a new VS Code window
4. Consider using VS Code Insiders edition which often has better Mermaid support