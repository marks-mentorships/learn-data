# Exercise: Count the errors

## Goal

A server wrote a log file. Use `grep` to find out **how many lines are errors**, and to save those lines in a new file.

## Before you start

The course window is busy waiting for your keys. **Open a second terminal window** to do the exercise:

- **Mac:** press **Cmd + T** inside Terminal (opens a new tab).
- **Windows (WSL):** in Windows Terminal press **Ctrl + Shift + T**, and make sure the new tab is **Ubuntu**.

## Steps

**1. Go to the course folder.**

```bash
cd learn-data/terminal
pwd
```

The path should end with `learn-data/terminal`. If not, `cd` to wherever you put the course.

**2. Enter the playground and look at the log.**

```bash
cd playground/grep
ls
head -5 server.log
```

`head -5` prints the first 5 lines. Each line has a time, a level (`INFO`, `WARN` or `ERROR`) and a message.

**3. Count the error lines.**

We want lines with the level `ERROR` in capital letters. Some `INFO` lines contain the lowercase word `error` in the message, for example "no error found". Those are not errors. Decide which flag you need (and whether you need `-i`).

```bash
grep -c ERROR server.log
```

This prints one number. That is your answer.

**4. Save the error lines into a file.**

```bash
grep ERROR server.log > errors.txt
```

Check it:

```bash
cat errors.txt
```

You should see only `ERROR` lines.

**5. Write the number into the answer file.**

Go back to the course folder and write the number from step 3. Replace `NUMBER` with it:

```bash
cd ~/learn-data/terminal
echo "NUMBER" > answers/grep.txt
```

If you put the course somewhere other than your home folder, `cd` there instead.

**6.** Go back to the course window and press `v` to verify.

## What the verifier checks

- `answers/grep.txt` contains the correct number of `ERROR` lines.
- `playground/grep/errors.txt` exists and every line in it is an `ERROR` line.

## If it fails

| What you see | Fix |
|--------------|-----|
| `answer does not match yet` | Did you use `-i`? That also counts the lowercase "error" lines. Use `grep -c ERROR` with capitals and no `-i`. |
| `answers/grep.txt not found` | Run `pwd`. You must be in `learn-data/terminal` when you type the `echo` command. |
| `errors.txt is missing or does not match` | Run the `grep ERROR server.log > errors.txt` command inside `playground/grep`. Use `>` with a single arrow. |
| You messed up the playground | Press `x` in the course window to reset it. |

## After you pass

Press `n` to move on to the next item.
