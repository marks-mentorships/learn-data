# Exercise: Find, back up and mark your rc file

## Goal

Find your shell's config file, make a backup, and add a harmless comment line at the end of the file.

This exercise touches your real config file. The backup makes it safe. The comment line does nothing to your terminal.

## Before you start

Open a **second terminal window**:

- **Mac:** **Cmd + T** in Terminal.
- **Windows (WSL):** **Ctrl + Shift + T** in Windows Terminal, and make sure the new tab is **Ubuntu**.

## Steps

**1. Find out which shell you have.**

```bash
echo $SHELL
```

- `/bin/zsh`: you are on **Mac**. Your file is `~/.zshrc`.
- `/bin/bash`: you are on **WSL**. Your file is `~/.bashrc`.

**2. Make a backup.**

Mac (zsh):

```bash
touch ~/.zshrc
cp ~/.zshrc ~/.zshrc.bak
```

WSL (bash):

```bash
touch ~/.bashrc
cp ~/.bashrc ~/.bashrc.bak
```

`touch` makes sure the file exists. It does not change a file that is already there.

**3. Check the backup exists.**

```bash
ls -a ~ | grep bak
```

You should see `.zshrc.bak` (Mac) or `.bashrc.bak` (WSL).

**4. Add the marker line to the end of your rc file.**

Mac:

```bash
echo '# learn_terminal was here' >> ~/.zshrc
```

WSL:

```bash
echo '# learn_terminal was here' >> ~/.bashrc
```

Use **two** arrows `>>`. Then look at the last lines:

```bash
tail -3 ~/.zshrc      # Mac
tail -3 ~/.bashrc     # WSL
```

**5.** Go back to the course window and press `v` to verify.

## What the verifier checks

- A backup file exists (`~/.zshrc.bak` or `~/.bashrc.bak`).
- The rc file for **your** shell contains the line `# learn_terminal was here`.

The verifier only reads your files. It never changes them.

## If it fails

| What you see | Fix |
|--------------|-----|
| `no backup found` | Run the `cp` command from step 2, with the file that matches your shell. |
| `marker line not found` | You may have edited the wrong file. Check `echo $SHELL`, and use `.zshrc` for zsh and `.bashrc` for bash. Check the spelling. |
| You used `>` by mistake and the file is empty | Restore it: `cp ~/.zshrc.bak ~/.zshrc` (Mac) or `cp ~/.bashrc.bak ~/.bashrc` (WSL). Then redo step 4. |
| `cp: no such file` | Run `touch` first (step 2), then `cp`. |

## After you pass

Press `n` to move on.
