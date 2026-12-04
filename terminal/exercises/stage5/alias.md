# Exercise: Create the alias `tl`

## Goal

Create an alias `tl` that runs `ls -la`, save it in your rc file, and make sure your shell knows it.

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

**2. Backup.** Skip if you already did it. Running it again overwrites the old backup with your current file, which is fine.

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

**3. Add the alias to the end of the file.** Two arrows `>>`!

Mac:

```bash
echo "alias tl='ls -la'" >> ~/.zshrc
```

WSL:

```bash
echo "alias tl='ls -la'" >> ~/.bashrc
```

**4. Reload the file in this window.**

```bash
source ~/.zshrc      # Mac
source ~/.bashrc     # WSL
```

**5. Try it.**

```bash
alias tl
tl
```

`tl` should list your files in long format, including hidden ones.

**6.** Go back to the course window and press `v` to verify.

## What the verifier checks

It starts a fresh copy of your shell, the same way a new terminal window would, and runs `alias tl`. The answer must be `ls -la`. Your files are only read.

## If it fails

| What you see | Fix |
|--------------|-----|
| `alias tl not found` | The line is not in the right file, or has a typo. Run `grep tl ~/.zshrc` (Mac) or `grep tl ~/.bashrc` (WSL) to look. |
| It printed something other than `ls -la` | Fix the line so it reads exactly `alias tl='ls -la'`. Remove duplicates with `nano`. |
| `command not found: tl` in your window | Run `source ~/.zshrc` (Mac) or `source ~/.bashrc` (WSL). |
| You broke your rc file | Restore it: `cp ~/.zshrc.bak ~/.zshrc` (Mac) or `cp ~/.bashrc.bak ~/.bashrc` (WSL). |

## After you pass

Press `n` to move on.
