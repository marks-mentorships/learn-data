# Aliases: your own shortcuts

## What is an alias?

An **alias** is a short nickname for a longer command. You type the nickname. The shell replaces it with the full command.

```bash
$ alias tl='ls -la'
$ tl
```

Now `tl` runs `ls -la`. No spaces around the `=`. The long command goes in single quotes.

![A stick figure types tl, the shell swaps it for ls -la, and the long listing appears.](../../images/stage5/alias/01_alias_swap.png)

This only lasts until you close the window. To keep it, write it in your rc file.

![An alias typed in one window is gone in a new window, but an alias saved in the rc file works in every new window.](../../images/stage5/alias/03_window_vs_file.png)

## Step 1: back up (always first)

Which file is yours? Check with `echo $SHELL`.

| `echo $SHELL` | Your rc file | Used on |
|---------------|--------------|---------|
| `/bin/zsh` | `~/.zshrc` | Mac |
| `/bin/bash` | `~/.bashrc` | WSL |

Make a backup (skip this if you already did it in the last exercise):

```bash
$ cp ~/.zshrc ~/.zshrc.bak      # Mac
$ cp ~/.bashrc ~/.bashrc.bak    # WSL
```

## Step 2: add the alias

```bash
$ echo "alias tl='ls -la'" >> ~/.zshrc      # Mac
$ echo "alias tl='ls -la'" >> ~/.bashrc     # WSL
```

The outer quotes are double `"`, the inner ones are single `'`. This way the single quotes end up in the file. Two arrows `>>` add to the end.

![The echo command with double quotes outside and single quotes inside appends alias tl='ls -la' to the end of the rc file.](../../images/stage5/alias/04_quotes.png)

Or open the file with `nano ~/.zshrc` or `nano ~/.bashrc` and type the line. Save with **Ctrl + O**, **Enter**, exit with **Ctrl + X**.

## Step 3: use it

A new window reads the file. In the same window, run:

```bash
$ source ~/.zshrc      # Mac
$ source ~/.bashrc     # WSL
```

Then check:

```bash
$ alias tl
```

| System | What you see |
|--------|--------------|
| Mac (zsh) | `tl='ls -la'` |
| WSL (bash) | `alias tl='ls -la'` |

Both mean the same. zsh leaves off the word `alias`.

![The output of alias tl on Mac and WSL, and a wrong alias with spaces around the equals sign next to the right one without spaces.](../../images/stage5/alias/05_check_alias.png)

## Handy aliases people use

```bash
alias ll='ls -la'
alias gs='git status'
alias ..='cd ..'
```

![A table of nicknames and their full commands: tl and ll for ls -la, gs for git status and .. for cd ..](../../images/stage5/alias/02_nickname_table.png)

Be careful when you pick a name. If you reuse the name of a real command, your alias hides it. Ubuntu already comes with `ll`, and some Mac setups (like Oh My Zsh) have it too. That is why this exercise uses `tl`, which clashes with nothing.

## See and remove aliases

```bash
$ alias           # list every alias
$ unalias tl      # remove it from this window only
```

To remove it for good, delete the line from your rc file.

## Common mistakes

- **Spaces around `=`.** `alias tl = 'ls'` fails. Write `alias tl='ls'`.
- **Forgot the quotes** around the command.
- **Wrong file.** zsh does not read `.bashrc`. Check `echo $SHELL`.
- **Alias works in one window but not in a new one.** You did not save it in the rc file.
- **Alias does not work in the same window.** Run `source` on your rc file.
- **Aliases cannot take arguments in the middle.** `tl` then `-h` works because the text after the alias is added at the end.

Ready? Press `n` and open the exercise.
