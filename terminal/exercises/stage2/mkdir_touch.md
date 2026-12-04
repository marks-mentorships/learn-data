# Exercise: Build a project skeleton

## Goal

Create a small project layout using `mkdir` and `touch`. This is how almost every real project starts.

The layout to build, inside `playground/mkdir_touch/`:

```
project/
  README.md
  src/
    main.py
  docs/
    guide.md
```

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + T**, in an **Ubuntu** tab.

## Steps

**1. Go to the empty workspace.**

```bash
cd ~/learn-data/terminal/playground/mkdir_touch
ls
```

You see only `README.txt`.

**2. Make the folders.** `project/src` contains a folder inside a folder, so use `-p`:

```bash
mkdir -p project/src
mkdir project/docs
```

**3. Make the files.**

```bash
touch project/README.md
touch project/src/main.py
touch project/docs/guide.md
```

**4. Check your work.**

```bash
ls -R project
```

You should see `README.md`, `docs`, `src` and the two files in their folders.

**5.** Press `v` in the course window.

## What the verifier checks

- The folders `project`, `project/src` and `project/docs` exist.
- The files `project/README.md`, `project/src/main.py` and `project/docs/guide.md` exist.

## If it fails

| What you see | Fix |
|--------------|-----|
| `mkdir: project: No such file or directory` or `cannot create directory` | Use `mkdir -p` to create the parent folders too. |
| `No such file or directory` from `touch` | The folder must exist before you create a file in it. Run `mkdir` first. |
| A file is missing | Run `ls -R project` and compare to the layout above. Watch the spelling and the file endings (`.md`, `.py`). |
| You are in the wrong folder | Run `pwd`. You must be inside `playground/mkdir_touch`. |
| You messed up | Press `x` in the course window to reset. |

## After you pass

Press `n` for the next item.
