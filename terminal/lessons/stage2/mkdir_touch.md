# Make things: `mkdir` and `touch`

## Create folders with `mkdir`

`mkdir` means "make directory" (a directory is a folder). Give it a name:

```bash
$ mkdir projects
$ ls
projects
```

![Left: a terminal showing mkdir projects, then ls printing projects. Right: the current folder now holds a new folder called projects.](../../images/stage2/mkdir_touch/01_mkdir_basic.png)

You can make several at once:

```bash
$ mkdir src docs tests
```

## Nested folders with `-p`

If you try to create a folder inside one that does not exist yet, you get an error:

```bash
$ mkdir app/src
mkdir: app: No such file or directory
```

Add `-p` ("parents"). It creates every missing folder along the way:

```bash
$ mkdir -p app/src
```

`-p` is also safe to run twice. If the folder is already there, nothing happens and there is no error.

![Two panels. Without -p, mkdir app/src fails because the app folder does not exist. With -p, both app and src are created.](../../images/stage2/mkdir_touch/02_mkdir_p.png)

## Create empty files with `touch`

`touch` makes an empty file. If the file already exists, it only updates the "last changed" time.

```bash
$ touch notes.txt
$ ls
notes.txt
```

You can create several:

```bash
$ touch a.txt b.txt c.txt
```

You can also use a path:

```bash
$ touch app/src/main.py
```

The folder in the path must already exist. `touch` makes files, never folders.

![Two panels. touch on a missing notes.txt creates an empty file. touch on an existing notes.txt keeps the text hello and only changes the time from 09:00 to 14:30.](../../images/stage2/mkdir_touch/03_touch.png)

## Spaces in names

The shell uses spaces to separate things. `mkdir my project` makes **two** folders called `my` and `project`. Two fixes:

- Use quotes: `mkdir "my project"`.
- Better: avoid spaces. Use `my_project` or `my-project`. Programmers do this everywhere.

![Two panels. mkdir my project without quotes makes two folders, my and project. With quotes it makes one folder called my project.](../../images/stage2/mkdir_touch/04_spaces.png)

## Check your work

`ls` shows what you made. `ls -R` shows folders and everything inside them, going down all the levels:

```bash
$ ls -R app
src
app/src:
main.py
```

![Left: a tree with folder app, folder src inside it, and main.py inside src. Right: the output of ls -R app listing src, then app/src: and main.py, with an arrow from the second block to the src folder.](../../images/stage2/mkdir_touch/05_ls_r.png)

## Mac vs WSL

These commands work the same in zsh and bash. To see the result in a window, run `open .` on a Mac or `explorer.exe .` on WSL.

## Common mistakes

- **`mkdir: cannot create directory 'a/b': No such file or directory`** on Linux, or `mkdir: a: No such file or directory` on Mac. The parent does not exist. Add `-p`.
- **`File exists`.** A folder or file with that name is already there. Pick a new name.
- **Wrong place.** Files appear in the folder you are standing in. Run `pwd` to be sure.
- **Capital letters.** `Docs` and `docs` are different folders.
