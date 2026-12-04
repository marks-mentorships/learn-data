# Exercise: Tidy up a messy folder

## Goal

Use `cp`, `mv` and `rm` to tidy a messy folder. All the work happens inside `playground/cp_mv_rm/`, so nothing real can be lost.

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + T**, in an **Ubuntu** tab.

## Steps

**1. Go to the folder and look around.**

```bash
cd ~/learn-data/terminal/playground/cp_mv_rm
ls
```

You see `report_draft.txt`, `todo.txt`, `teh_notes.txt`, `junk1.tmp`, `junk2.tmp`, and the folders `photos` and `archive`.

**2. Copy the report.** Make a backup called `report_backup.txt`. Keep the original.

```bash
cp report_draft.txt report_backup.txt
```

**3. Move `todo.txt` into the `archive` folder.**

```bash
mv todo.txt archive/
```

**4. Fix a typo in a file name.** Rename `teh_notes.txt` to `the_notes.txt`:

```bash
mv teh_notes.txt the_notes.txt
```

**5. Copy a whole folder.** Copy `photos` to `photos_backup`. Folders need `-r`:

```bash
cp -r photos photos_backup
```

**6. Delete the junk.** First look at what will be deleted:

```bash
ls *.tmp
```

You should see only `junk1.tmp` and `junk2.tmp`. Then delete them:

```bash
rm junk1.tmp junk2.tmp
```

**7. Check.**

```bash
ls
ls archive
```

**8.** Press `v` in the course window.

## What the verifier checks

- `report_backup.txt` has the same text as `report_draft.txt`, and `report_draft.txt` is still there.
- `todo.txt` moved into `archive/` and is no longer in the main folder.
- `the_notes.txt` exists and `teh_notes.txt` is gone.
- `photos_backup/cat.txt` exists, and `photos/cat.txt` is still there.
- `junk1.tmp` and `junk2.tmp` are gone.

## If it fails

| What you see | Fix |
|--------------|-----|
| `is a directory (not copied)` or `-r not specified` | Folders need `cp -r photos photos_backup`. |
| `report_draft.txt` is missing | You used `mv` instead of `cp`. Press `x` to reset and start again. |
| `No such file or directory` | Run `ls` and check the spelling. Be inside `playground/cp_mv_rm`. |
| You deleted the wrong file | There is no undo. Press `x` to reset the exercise. |

## After you pass

Press `n` for the next item.
