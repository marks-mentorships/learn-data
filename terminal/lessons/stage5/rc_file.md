# Your shell's settings file

## What is a config file?

Every time you open a terminal, the shell (the program that reads your commands) starts up. First it reads a **settings file** and runs every line in it. This is where you keep your own shortcuts and settings, so you do not retype them every day.

![Opening a new window starts the shell, which reads the rc file line by line before the prompt appears. The file is ~/.zshrc on Mac and ~/.bashrc on WSL.](../../images/stage5/rc_file/01_open_window.png)

Config files are called **rc files** ("run commands"). They are text files in your home folder. Their names start with a dot, which makes them **hidden** (you used `ls -a` in stage 1).

## Which file is mine?

It depends on your shell. Check:

```bash
$ echo $SHELL
```

| You see | Your shell | Your file | Used on |
|---------|-----------|-----------|---------|
| `/bin/zsh` | zsh | **`~/.zshrc`** | Mac |
| `/bin/bash` | bash | **`~/.bashrc`** | WSL (Ubuntu) |

If it says something else, ask your instructor before going further. In this course, the rest of stage 5 calls your file "your rc file". Wherever you see `~/.zshrc`, WSL students use `~/.bashrc` instead. Both are shown in every command.

`~` means your home folder. `~/.zshrc` is the file `.zshrc` in your home folder.

![echo $SHELL gives /bin/zsh, so the file is ~/.zshrc on Mac, or /bin/bash, so the file is ~/.bashrc on WSL.](../../images/stage5/rc_file/02_which_file.png)

## Step 1: always make a backup

You are about to edit a file your terminal depends on. A typo can break your terminal. A **backup** is a copy you can restore.

**Mac (zsh):**

```bash
$ cp ~/.zshrc ~/.zshrc.bak
```

**WSL (bash):**

```bash
$ cp ~/.bashrc ~/.bashrc.bak
```

`cp` copies a file (stage 2). If you get `No such file or directory` on a Mac, you do not have a `.zshrc` yet. That is fine. Create an empty one, then back it up:

```bash
$ touch ~/.zshrc
$ cp ~/.zshrc ~/.zshrc.bak
```

Check the copy exists:

```bash
$ ls -a ~ | grep bak
```

**To undo everything** later, copy the backup back over the original:

```bash
$ cp ~/.zshrc.bak ~/.zshrc      # Mac
$ cp ~/.bashrc.bak ~/.bashrc    # WSL
```

![The rc file is copied to a .bak file with cp, and an arrow shows copying it back to undo. Names are shown for Mac and WSL.](../../images/stage5/rc_file/03_backup.png)

## Step 2: read it

```bash
$ cat ~/.zshrc      # Mac
$ cat ~/.bashrc     # WSL
```

On WSL, `.bashrc` already has many lines (Ubuntu fills it in for you). On a Mac, `.zshrc` may be empty or short. Lines starting with `#` are **comments**: notes the shell ignores.

## Step 3: add a line

There are two ways. Pick one.

### Way A: append with `echo` and `>>`

```bash
$ echo '# hello from me' >> ~/.zshrc      # Mac
$ echo '# hello from me' >> ~/.bashrc     # WSL
```

- Use **two** arrows `>>`. It means "add to the end of the file".
- **One** arrow `>` would **replace the whole file**. Do not do that. (This is why we made a backup.)
- Put the text in single quotes `'...'`.

![>> adds the new line to the end of the file, while > replaces the whole file and the old lines are gone.](../../images/stage5/rc_file/04_append_overwrite.png)

### Way B: edit with `nano`

`nano` is a small text editor inside the terminal. It is installed on Mac and on Ubuntu.

```bash
$ nano ~/.zshrc      # Mac
$ nano ~/.bashrc     # WSL
```

Use the arrow keys to move. Type normally. At the bottom you see the commands. `^` means Control:

| Keys | What it does |
|------|--------------|
| **Ctrl + O**, then **Enter** | Save ("write Out") |
| **Ctrl + X** | Exit |

![A nano screen with two lines of text and the bottom bar showing ^O Write Out and ^X Exit, with the keys to save and exit.](../../images/stage5/rc_file/05_nano.png)

Scroll to the end of the file with **Ctrl + V** or the arrow keys before typing.

**Do not use Windows Notepad** to edit `~/.bashrc` on WSL. It can add invisible Windows line endings that break bash.

## Step 4: tell the terminal to reread it

Changes only apply to **new** terminal windows. To apply them to the window you are in, run `source` (the next lessons explain it):

```bash
$ source ~/.zshrc      # Mac
$ source ~/.bashrc     # WSL
```

## Removing a line later

The simple way is to restore your backup. To remove one specific line, you can use `sed`. This is a place where Mac and Linux differ:

```bash
# Mac (BSD sed): there is an empty '' after -i
$ sed -i '' '/hello from me/d' ~/.zshrc

# WSL (GNU sed): no '' after -i
$ sed -i '/hello from me/d' ~/.bashrc
```

`/hello from me/d` means "delete every line containing that text". If you put the Mac form on Linux, or the other way round, you get an error or a stray backup file. When unsure, use `nano`.

## Common mistakes

- **Editing the wrong file.** zsh does not read `.bashrc`, and bash does not read `.zshrc`. Check `echo $SHELL`.
- **Using `>` instead of `>>`.** That erases your file. Restore from the `.bak` copy.
- **No `.bak` backup before you start.**
- **Typing in the course window.** Use a second window.
- **Nothing happens.** The change only shows in new windows, or after `source`.

Ready? Press `n` and open the exercise.
