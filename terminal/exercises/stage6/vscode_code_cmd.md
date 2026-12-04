# Exercise: Get the `code` command working

## Goal

Make `code .` open a folder in VS Code from your terminal.

## Before you start

Open a **second terminal tab**. Mac: **Cmd + T**. Windows: **Ctrl + Shift + T**, pick **Ubuntu**.

## Steps (Mac)

1. Install VS Code if you do not have it: download it from [code.visualstudio.com](https://code.visualstudio.com) into **Applications**, or run `brew install --cask visual-studio-code`.
2. Open VS Code.
3. Press **Cmd + Shift + P**, type `shell command`, and choose **Shell Command: Install 'code' command in PATH**.
4. Open a **new** terminal tab, then run:

```bash
code --version
```

## Steps (Windows with WSL)

1. Install VS Code **on Windows** from [code.visualstudio.com](https://code.visualstudio.com). Keep **Add to PATH** ticked.
2. In VS Code, open Extensions, search for **WSL**, and install the Microsoft one.
3. In an **Ubuntu** tab:

```bash
code --version
```

## Try it (both)

```bash
cd ~
code .
```

VS Code opens your home folder. On Windows the bottom-left corner says **WSL: Ubuntu**.

Then go back to the course window and press `v`.

## What the verifier checks

- The `code` command is found on your PATH, in a fresh login shell.

## If it fails

| What you see | Fix |
|--------------|-----|
| Mac: `command not found: code` | Redo step 3, then open a new tab. |
| Mac: the palette shows no "Shell Command" entry | Type `shell command` slowly and check you are in VS Code, not a browser. |
| WSL: `command not found: code` | VS Code is not on Windows, or "Add to PATH" was off. Reinstall it, run `wsl --shutdown` in PowerShell, open Ubuntu again. |
| WSL: VS Code opens but does not say WSL | Install the WSL extension and run `code .` again from Ubuntu. |

## After you pass

Press `n` to move on.
