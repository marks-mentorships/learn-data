# Exercise: Put `~/tl-bin` on your PATH

## Goal

Create the folder `~/tl-bin`, copy a small program into it, add the folder to your PATH in your rc file, and run the program by its name from anywhere.

This edits your **real** rc file. Make a backup first.

## Before you start

Open a **second terminal window**:

- **Mac:** **Cmd + T** in Terminal.
- **Windows (WSL):** **Ctrl + Shift + T** in Windows Terminal, and make sure the new tab is **Ubuntu**.

## Steps

**1. Which rc file?**

```bash
echo $SHELL
```

`/bin/zsh` means `~/.zshrc` (Mac). `/bin/bash` means `~/.bashrc` (WSL).

**2. Backup.**

Mac:

```bash
touch ~/.zshrc
cp ~/.zshrc ~/.zshrc.bak
```

WSL:

```bash
touch ~/.bashrc
cp ~/.bashrc ~/.bashrc.bak
```

**3. Make the folder and copy the program into it.**

Start from the course folder (the `learn-data/terminal` folder):

```bash
mkdir -p ~/tl-bin
cd learn-data/terminal
cp playground/path_add/learn-hello ~/tl-bin/
ls -l ~/tl-bin
```

`learn-hello` should show `x` permissions (`-rwxr-xr-x`). It is already runnable.

**4. Add the folder to PATH, in your rc file.** Keep the single quotes! Two arrows `>>`!

Mac:

```bash
echo 'export PATH="$HOME/tl-bin:$PATH"' >> ~/.zshrc
```

WSL:

```bash
echo 'export PATH="$HOME/tl-bin:$PATH"' >> ~/.bashrc
```

**5. Reload and test.**

```bash
source ~/.zshrc      # Mac
source ~/.bashrc     # WSL
echo $PATH | tr ':' '\n' | head -3
cd ~
learn-hello
which learn-hello
```

`learn-hello` prints a hello message, even though you are in your home folder. That is the point of PATH.

**6.** Go back to the course window and press `v` to verify.

## What the verifier checks

It starts a fresh copy of your shell like a new terminal window would and checks that:

- `$HOME/tl-bin` is one of the folders in `$PATH`.
- `learn-hello` is found as a command.

Your files are only read.

## If it fails

| What you see | Fix |
|--------------|-----|
| `~/tl-bin is not on your PATH` | The line is missing or in the wrong file. Run `grep tl-bin ~/.zshrc` (Mac) or `grep tl-bin ~/.bashrc` (WSL). Check that you used `$HOME`, not `~`. |
| `learn-hello not found` | Copy the program again (step 3). Check `ls ~/tl-bin`. |
| `command not found: ls` (everything broke) | You forgot `:$PATH` at the end. Close this window, open a new one, restore your backup: `cp ~/.zshrc.bak ~/.zshrc` (Mac) or `cp ~/.bashrc.bak ~/.bashrc` (WSL). Redo step 4. |
| `permission denied` | `chmod +x ~/tl-bin/learn-hello` |
| You pressed `x` in the course | That resets only the playground. Your rc file is untouched. |

## After you pass

Press `n` to move on.
