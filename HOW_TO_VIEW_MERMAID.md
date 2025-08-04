# How to View Mermaid Diagrams in VS Code

## ✅ Setup Completed

I've done the following:
1. Removed conflicting Mermaid extensions
2. Ensured Markdown Preview Enhanced is installed
3. Created workspace-specific settings in `.vscode/settings.json`
4. Restarted VS Code

## 📖 How to View Mermaid Diagrams Now

### Method 1: Markdown Preview Enhanced (RECOMMENDED)
1. Open any `.md` file with Mermaid diagrams (like README.md or mermaid-test.md)
2. Use one of these shortcuts:
   - Press `Cmd+K` then `V` - Opens preview to the side
   - Press `Cmd+Shift+V` - Opens preview in same tab
   - Right-click in the editor and select "Markdown Preview Enhanced: Open Preview to the Side"

### Method 2: Command Palette
1. Press `Cmd+Shift+P`
2. Type "Markdown Preview Enhanced: Open Preview to the Side"
3. Press Enter

## 🎯 Test It Now

1. Open `mermaid-test.md`
2. Press `Cmd+K` then `V`
3. You should see three rendered diagrams (flowchart, sequence diagram, and pie chart)

## ⚠️ Important Notes

- **Use Markdown Preview Enhanced**, not the default VS Code markdown preview
- If you see "MPE" in the preview window title, you're using the correct preview
- The preview window should show "Markdown Preview Enhanced" in its tab

## 🔧 If Still Not Working

Try these commands in the terminal:

```bash
# Clear VS Code cache
rm -rf ~/Library/Application\ Support/Code/Cache/*
rm -rf ~/Library/Application\ Support/Code/CachedData/*

# Restart VS Code
killall "Code" 2>/dev/null || true
open -a "Visual Studio Code" /Users/proth/repos/core/
```

Then:
1. Open README.md
2. Press `Cmd+K` then `V`
3. Make sure you see "MPE" in the preview tab title

## 🚀 Alternative: View in Browser

If VS Code still won't cooperate, you can view the rendered README with Mermaid diagrams:

1. Push to GitHub - GitHub renders Mermaid natively
2. Use online viewer: https://mermaid.live/
3. Use a different markdown editor like Typora or Obsidian

The Markdown Preview Enhanced extension is now your default Mermaid renderer. Just remember to use `Cmd+K V` instead of the regular preview!