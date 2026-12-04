# Exercise: Track down the key and clean up

## Goal

A pretend laptop has hundreds of nested files. Use `find` to:

1. Locate the one file that ends in `.key` and read the code inside it.
2. Delete every file that ends in `.tmp`, without touching anything else.

## Before you start

Open a **second terminal window** (the course window is busy):

- **Mac:** **Cmd + T** in Terminal.
- **Windows (WSL):** **Ctrl + Shift + T** in Windows Terminal, and make sure the new tab is **Ubuntu**.

## Steps

**1. Go to the playground.**

```bash
cd learn-data/terminal/playground/find
ls
```

If `cd learn-data/terminal` fails, the course is not in your home folder. `cd` to wherever you put it.

**2. Find the `.key` file.**

```bash
find . -name "*.key"
```

You should see exactly one path. It is nested several folders deep.

**3. Read it.**

Copy the path that `find` printed and use `cat`:

```bash
cat ./the/path/you/found/server.key
```

Tip: type `cat ` then paste the path, or use Tab completion.

**4. Look at the `.tmp` files, without deleting anything yet.**

```bash
find . -name "*.tmp"
```

You should see three paths. One of them is inside a hidden folder (`.cache`). `find` shows hidden files too.

**5. Delete them.**

Look at the list above, then add `-delete` to the end of the same command:

```bash
find . -name "*.tmp" -delete
find . -name "*.tmp"
```

The second command should print nothing. There is a file called `notes.tmp.txt`. It does **not** end in `.tmp`, so it must survive. `"*.tmp"` only matches names that end in `.tmp`.

**6. Write the code from step 3 into the answer file.**

```bash
cd ../..
echo "THE-CODE" > answers/find.txt
```

You started in `learn-data/terminal/playground/find`, so `cd ../..` brings you back to `learn-data/terminal`. Check with `pwd`.

**7.** Go back to the course window and press `v` to verify.

## What the verifier checks

- `answers/find.txt` contains the code from the `.key` file.
- The three `.tmp` files are gone.
- `notes.tmp.txt` and `budget/2024/summary.txt` still exist.

## If it fails

| What you see | Fix |
|--------------|-----|
| `answer does not match yet` | Run `cat` on the `.key` file again and copy the code exactly, with its dashes. |
| A `.tmp` file still exists | Run `find . -name "*.tmp"` inside `playground/find`. Did the first command run in the right folder? |
| `notes.tmp.txt should still exist` | You deleted too much. Press `x` to reset the playground and start over. |
| `paths must precede expression` | Put quotes around `"*.key"` and `"*.tmp"`. |

## After you pass

Press `n` to move on.
