# Add a folder to your PATH for good

## The problem

In the last stage you learned that the terminal finds programs by looking through the folders in `$PATH`. You added a folder for **one window only**. Now you will make it permanent, by putting the `export PATH=...` line in your rc file.

This is how real tools are installed: Homebrew, `uv`, Node and many more put one line in your rc file so their programs can be found.

## A personal programs folder

Developers keep their own scripts in a folder and add it to PATH. Common names are `~/bin` and `~/.local/bin`. In this course we use **`~/tl-bin`**, because it clashes with nothing on your computer.

(Note: Ubuntu automatically adds `~/bin` to PATH on login if the folder exists. That is why we use a different name here, so you see your own change at work.)

```bash
$ mkdir -p ~/tl-bin
```

`-p` means "do not complain if it already exists".

## The line to add

```bash
export PATH="$HOME/tl-bin:$PATH"
```

Read it: "set PATH to my `tl-bin` folder, a colon, then everything PATH already had". The new folder goes **first**, so the shell searches it first.

![The export PATH line is split into my folder $HOME/tl-bin, a colon, and the old $PATH, producing a new PATH where tl-bin is searched first.](../../images/stage5/path_add/01_path_formula.png)

Three rules:

1. **Always keep `:$PATH` at the end.** Without it you throw away the whole list and `ls` stops working.
2. **Use `$HOME`, not `~`, inside quotes.** Inside quotes the shell does not expand `~`, so PATH would contain a literal `~`, and zsh will not find programs there. `$HOME` works every time.
3. **Quote the value.** It protects you from folder names with spaces.

![Inside quotes $HOME expands to a real folder on Mac and WSL, but a ~ stays a plain tilde and the folder is not found.](../../images/stage5/path_add/02_home_vs_tilde.png)

![Forgetting :$PATH leaves only tl-bin on PATH, so ls fails with command not found. Closing the window or restoring the backup fixes it.](../../images/stage5/path_add/05_forgot_path.png)

## Step 1: back up (always first)

| `echo $SHELL` | Your rc file | Used on |
|---------------|--------------|---------|
| `/bin/zsh` | `~/.zshrc` | Mac |
| `/bin/bash` | `~/.bashrc` | WSL |

```bash
$ cp ~/.zshrc ~/.zshrc.bak      # Mac
$ cp ~/.bashrc ~/.bashrc.bak    # WSL
```

If `cp` says "No such file", run `touch ~/.zshrc` (or `~/.bashrc`) first.

## Step 2: add it to your rc file

```bash
$ echo 'export PATH="$HOME/tl-bin:$PATH"' >> ~/.zshrc      # Mac
$ echo 'export PATH="$HOME/tl-bin:$PATH"' >> ~/.bashrc     # WSL
```

**Single** quotes on the outside are important here. They stop the shell from filling in `$HOME` and `$PATH` right now. You want the file to contain the words `$HOME` and `$PATH`, so they get filled in each time a window opens.

![Single quotes write the words $HOME and $PATH into the file as typed, while double quotes fill them in right away and write one giant fixed line.](../../images/stage5/path_add/03_single_vs_double.png)

## Step 3: load it and test it

```bash
$ source ~/.zshrc      # Mac
$ source ~/.bashrc     # WSL
$ echo $PATH | tr ':' '\n' | head -3
```

The first line should be your home folder followed by `/tl-bin`. Put a program in the folder and run it by name:

```bash
$ cp some-script ~/tl-bin/
$ some-script
```

![A folder tree with tl-bin under the home folder holding learn-hello. From the home folder, typing learn-hello runs it, and which shows its path on Mac and WSL.](../../images/stage5/path_add/04_run_from_home.png)

(The program needs the `x` permission, from the `chmod` lesson.)

## If you added the same folder twice

Running the `echo ... >> file` command twice adds the line twice. It is harmless: PATH just has the folder twice. Clean it up with `nano`.

## Common mistakes

- **Forgot `:$PATH`.** Every command says `command not found`, even `ls`. Close the window and open a new one (it recovers), then restore your backup: `cp ~/.zshrc.bak ~/.zshrc` (Mac) or `cp ~/.bashrc.bak ~/.bashrc` (WSL).
- **Used `~` instead of `$HOME`** inside the quotes.
- **Used double quotes around the whole `echo` argument.** The shell fills in `$PATH` immediately and writes a giant fixed line into your file. Use single quotes.
- **Wrong rc file** for your shell.
- **Folder name is misspelled.** The shell does not warn you. PATH just contains a folder that does not exist.
- **Program not found even though the folder is on PATH.** It needs `chmod +x`.

Ready? Press `n` and open the exercise.
