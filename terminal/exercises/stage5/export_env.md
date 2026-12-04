# Exercise: Export `LEARN_TERMINAL_NAME`

## Goal

Create an environment variable `LEARN_TERMINAL_NAME` with your first name as the value, and save it in your rc file so every new terminal window has it.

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

**3. Add the line to the end of your rc file.** Replace `Sam` with your first name. Use `export`, and two arrows `>>`.

Mac:

```bash
echo 'export LEARN_TERMINAL_NAME="Sam"' >> ~/.zshrc
```

WSL:

```bash
echo 'export LEARN_TERMINAL_NAME="Sam"' >> ~/.bashrc
```

**4. Reload and check.**

```bash
source ~/.zshrc      # Mac
source ~/.bashrc     # WSL
echo $LEARN_TERMINAL_NAME
```

It should print your name.

**5. Check that it is exported, not just set.**

```bash
sh -c 'echo "a child program sees: $LEARN_TERMINAL_NAME"'
```

If your name appears, `export` worked.

**6.** Go back to the course window and press `v` to verify.

## What the verifier checks

It starts a fresh copy of your shell like a new terminal window would, then runs a child program that prints `LEARN_TERMINAL_NAME`. The value must not be empty. Your files are only read.

## If it fails

| What you see | Fix |
|--------------|-----|
| `LEARN_TERMINAL_NAME is empty or not exported` | Is the word `export` in the line? Is it in the right rc file? Does it have a value? |
| The line is there but still fails | Look at it: `grep LEARN ~/.zshrc` (Mac) or `grep LEARN ~/.bashrc` (WSL). It must read `export LEARN_TERMINAL_NAME="Sam"` with no spaces around `=`. |
| You broke your rc file | Restore it: `cp ~/.zshrc.bak ~/.zshrc` (Mac) or `cp ~/.bashrc.bak ~/.bashrc` (WSL). |

## After you pass

Press `n` to move on.
