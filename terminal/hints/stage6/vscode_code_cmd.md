## Hint 1

The terminal can only run `code` if a folder that contains it is on your PATH. VS Code can set that up for you, or you have to tell it to. Start by confirming VS Code itself is installed.

## Hint 2

Mac: inside VS Code press **Cmd + Shift + P**, type `shell command`, and pick the entry that says *Install 'code' ... in PATH*. WSL: VS Code must be installed on **Windows**, with **Add to PATH** ticked. After either, open a new terminal tab.

## Hint 3

Mac checklist: VS Code is in Applications, you ran the *Shell Command* entry, and you opened a new tab before `code --version`.

WSL checklist: install VS Code on Windows, install the WSL extension, then in PowerShell run `wsl --shutdown`, reopen Ubuntu and run `code --version`.
