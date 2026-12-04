# Search for files: `find`

## `grep` vs `find`

- `grep` looks **inside** files for words.
- `find` looks for **files and folders** by their name, type, size or age.

Use `find` when you think "I know a file is somewhere in here, but I forgot where."

![Left: grep looks inside a file at its lines of text. Right: find looks at the names of files and folders.](../../images/stage3/find/01_grep_vs_find.png)

## The basic shape

```bash
find WHERE -name "NAME"
```

- `WHERE` is the folder to start searching in. It also searches every folder inside it, and every folder inside those.
- `-name "NAME"` is the file name to match.

```bash
$ find . -name "report.txt"
./documents/work/report.txt
```

Always type the starting place. `.` means "the folder I am in right now". Linux (WSL) and new Macs let you leave it out, but old Macs do not. Typing `.` works everywhere.

![Left: a folder tree with two summary.txt files circled. Right: find . -name summary.txt prints their two paths under budget.](../../images/stage3/find/02_find_tree.png)

## Wildcards: the `*` star

`*` stands for "anything". Put quotes around the pattern so the terminal passes the star to `find` instead of expanding it itself.

```bash
$ find . -name "*.jpg"      # every file that ends in .jpg
$ find . -name "budget*"    # every file that starts with budget
```

Capital letters matter. `-iname` works like `-name` but ignores case, so `-iname "*.JPG"` also finds `cat.jpg`.

![The star in *.tmp means any name. draft.tmp, backup.tmp and session.tmp match, but notes.tmp.txt does not because it ends in .txt. The three matching paths are listed on the right.](../../images/stage3/find/03_wildcard.png)

## Only files, or only folders

```bash
$ find . -type f -name "*.log"    # f = files only
$ find . -type d -name "photos"   # d = directories (folders) only
```

![Left: -type d finds only the folder archive at ./logs/archive. Right: -type f finds only the files app.log and app-2023.log.](../../images/stage3/find/04_type_f_d.png)

## Size and age

```bash
$ find . -size +1M          # bigger than 1 megabyte
$ find . -mtime -1          # changed in the last 24 hours
```

These work the same on Mac and WSL.

## Do something with what you found

`find` prints the matches. You can also tell it to delete them:

```bash
$ find . -name "*.tmp"           # look first. Always.
$ find . -name "*.tmp" -delete   # then delete
```

**Warning:** `-delete` has no undo, no trash can. Run the command **without** `-delete` first, read the list, and only then add `-delete`. It is the same on Mac and WSL.

![A thoughtful stick figure beside two steps. Step 1 lists the three .tmp files. Step 2 adds -delete and the files are gone with no undo and no trash.](../../images/stage3/find/05_look_first.png)

## Reading the output

Every result is a path that starts from where you began searching. If you started with `.`, each line starts with `./`. Use `cat` on a path to read the file:

```bash
$ cat ./projects/api/notes.txt
```

## Mac vs Windows (WSL)

The commands on this page work on both. These differences matter later:

| What | Mac (BSD `find`) | WSL / Linux (GNU `find`) |
|------|------------------|--------------------------|
| Starting folder | Required on old macOS, optional on new | Optional (defaults to `.`) |
| `-printf` option | Does **not** exist | Exists |
| Case-insensitive name | `-iname` | `-iname` |

If a tutorial uses `-printf` and it fails on your Mac, that is why. This course does not need it.

## Common mistakes

- **Forgot the quotes:** `find . -name *.tmp` can fail with "paths must precede expression". Write `"*.tmp"`.
- **Nothing found.** Check the spelling, capital letters and the starting folder.
- **`Permission denied` lines** in the output. `find` is telling you about folders it may not open. Ignore them for now.
- **Running `-delete` straight away.** Look first.

Ready? Press `n` and open the exercise.
