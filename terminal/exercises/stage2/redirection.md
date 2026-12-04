# Exercise: Redirect output into files

## Goal

Use `>` and `>>` to create a file, add to a file without erasing it, and join two files.

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + T**, in an **Ubuntu** tab.

## Steps

**1. Go to the folder.**

```bash
cd ~/learn-data/terminal/playground/redirection
ls
cat diary.txt
```

You see `part1.txt`, `part2.txt`, `diary.txt` and `README.txt`. The diary has one line: Monday.

**2. Create a file with `>`.**

```bash
echo "hello terminal" > hello.txt
cat hello.txt
```

**3. Add a line to the diary with `>>`.** Keep Monday. Add a line starting with `Tuesday:`:

```bash
echo "Tuesday: learned redirection" >> diary.txt
cat diary.txt
```

You should see both lines. If you see only Tuesday, you used `>` and erased Monday. Press `x` to reset the exercise and try again.

**4. Join two files with `cat` and `>`.**

```bash
cat part1.txt part2.txt > combined.txt
cat combined.txt
```

You should see `apple` and then `banana`.

**5.** Press `v` in the course window.

## What the verifier checks

- `hello.txt` contains exactly `hello terminal`.
- `diary.txt` still has the Monday line and now has a Tuesday line after it.
- `combined.txt` contains `apple` and then `banana`.

## If it fails

| What you see | Fix |
|--------------|-----|
| The diary lost its Monday line | You used `>` instead of `>>`. Press `x` and try again. |
| `hello.txt` has extra text | The check wants exactly `hello terminal`. Run the `>` command again. It replaces the whole file. |
| `zsh: event not found` / `bash: !: event not found` | Your text contains `!`. Use single quotes. |
| You are in the wrong folder | Run `pwd`. You must be in `playground/redirection`. |

## After you pass

You have finished Stage 2. Press `n` to continue. A short quiz comes next.
