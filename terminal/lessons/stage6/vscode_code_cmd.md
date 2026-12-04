# VS Code and the `code` command

## Why a code editor?

Terminal tools like `nano` are fine for small edits. For real projects you want a proper editor. **Visual Studio Code** (VS Code) is free and used by most data and software engineers. The other learn_* courses use it too.

The magic trick is the **`code` command**. In a terminal, `code .` opens the current folder (`.` means "here") in VS Code. No clicking through menus.

![In a terminal, cd into ~/projects/shop and run code dot. VS Code opens showing the same folder, with README.md, app.py and data.csv in the sidebar.](../../images/stage6/vscode_code_cmd/01_code_dot.png)

## Mac

VS Code does not add `code` to your PATH on its own. You do it once from inside VS Code.

1. Download VS Code from [code.visualstudio.com](https://code.visualstudio.com) and drag it into your **Applications** folder. Or use Homebrew: `brew install --cask visual-studio-code`.
2. Open VS Code.
3. Press **Cmd + Shift + P**. This opens the **Command Palette**: a search box for every VS Code action.
4. Type `shell command` and pick **Shell Command: Install 'code' command in PATH**. (Newer versions word it as *Install 'code' and optionally 'copilot' commands in PATH*. Pick that one. You can answer No if it asks about Copilot.)
5. Open a **new** terminal tab and run `code --version`.

![Three steps on Mac. Press Cmd Shift P in VS Code, type shell command and pick Shell Command: Install code command in PATH, then open a new terminal tab and run code --version.](../../images/stage6/vscode_code_cmd/02_mac_palette.png)

## Windows with WSL

The rule: **VS Code is installed on Windows, not inside Ubuntu.** Then a small extension connects the two.

![Two boxes. VS Code is installed on the Windows side. Your project files live on the Ubuntu side. The WSL extension connects them so you can edit, save and run. Installing VS Code inside Ubuntu is crossed out.](../../images/stage6/vscode_code_cmd/03_wsl_two_sides.png)

1. Download VS Code for Windows from [code.visualstudio.com](https://code.visualstudio.com). In the installer, keep **Add to PATH** ticked.
2. Open VS Code on Windows. Click the **Extensions** icon in the left bar (four squares). Search for **WSL** (by Microsoft, id `ms-vscode-remote.remote-wsl`) and click Install.
3. Open an **Ubuntu** terminal, go to a folder, and run:

```bash
code .
```

The first time, VS Code downloads a small helper into Ubuntu. Wait a few seconds. VS Code opens, and the bottom-left corner shows a green box that says **WSL: Ubuntu**. That means VS Code is editing your Linux files, and its built-in terminal (Ctrl + `) is an Ubuntu terminal too.

![A VS Code window with a file sidebar, an editor, a terminal showing sam@pc:~/projects/shop$ and a WSL: Ubuntu box in the bottom-left corner.](../../images/stage6/vscode_code_cmd/04_green_badge.png)

## Check it works

```bash
code --version
```

## Common mistakes

- **`command not found: code` on Mac.** You skipped step 4, or you are in a terminal opened before it. Open a new tab.
- **`command not found: code` in Ubuntu.** VS Code is not installed on Windows yet, or "Add to PATH" was not ticked. Reinstall it with the box ticked, then run `wsl --shutdown` in PowerShell and reopen Ubuntu.
- **Installed VS Code inside Ubuntu.** Do not. Use the Windows version.

![Two fix paths for command not found: code. On Mac, install the code command from the palette, then open a new tab. On Windows with WSL, install VS Code on Windows with Add to PATH ticked, run wsl --shutdown in PowerShell, then reopen Ubuntu.](../../images/stage6/vscode_code_cmd/05_command_not_found.png)

Press `n` and do the exercise.
