# Exercise: Read a long log

## Goal

A log file has 120 lines. The first line and the last line each hide a code. Read just those lines with `head` and `tail`, then write the code to an answer file.

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + T**, in an **Ubuntu** tab.

## Steps

**1. Go to the folder.**

```bash
cd ~/learn-data/terminal/playground/read_files
ls
```

You see `poem.txt` and `server.log`.

**2. Read the short file with `cat`.**

```bash
cat poem.txt
```

**3. Try the long file with `less`.**

```bash
less server.log
```

Scroll with **Space** and the arrow keys. Press **q** to quit.

**4. Get the first line with `head`.**

```bash
head -n 1 server.log
```

It reads `# START code: ...`. Note the word.

**5. Get the last line with `tail`.**

```bash
tail -n 1 server.log
```

It reads `# END code: ...`. Note the number.

**6. Write the answer.** Join the word and the number with a dash. If the first code were `owl` and the last code were `99`, you would write `owl-99`. Go back to the course folder and write it:

```bash
cd ~/learn-data/terminal
echo "word-number" > answers/read_files.txt
```

**7.** Press `v` in the course window.

## What the verifier checks

- `answers/read_files.txt` contains the first code and the last code joined by a dash.

## If it fails

| What you see | Fix |
|--------------|-----|
| You are stuck in `less` | Press **q**. |
| `answers/read_files.txt not found` | You are in the wrong folder. `cd ~/learn-data/terminal`, then run `echo` again. |
| `answer does not match yet` | The format is `word-number`, like `owl-99`. No spaces. |
| You messed up the playground | Press `x` in the course window to reset. |

## After you pass

Press `n` for the next item.
