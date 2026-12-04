# Exercise: Find the hidden word

## Goal

A folder looks ordinary, but it hides a file with a secret word. Use `ls -la` to reveal it, then write the word into an answer file.

## Before you start

Open a **second terminal tab** for the exercise:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + T**, and make sure the tab is **Ubuntu**.

## Steps

**1. Go to the course folder.**

```bash
cd ~/learn-data/terminal
```

**2. Enter the playground and look around.**

```bash
cd playground/hidden_files
ls
```

You see `README.txt`, `notes.txt` and `photos`. Nothing about a secret.

**3. Reveal hidden files.**

```bash
ls -la
```

Two new names appear: `.hidden_note` (a file) and `.secrets` (a folder). The `.` and `..` rows are just shortcuts. On a Mac there may also be a `.DS_Store`. Ignore it.

**4. Read the hidden note.**

```bash
cat .hidden_note
```

It sends you to a hidden folder.

**5. Look inside the hidden folder.**

```bash
cd .secrets
ls -la
```

You see a hidden file. Its name starts with a dot too.

**6. Read the secret word.**

```bash
cat .password.txt
```

**7. Write the word.** Go back to the course folder and write only the word, without the sentence. If the line says `The secret word is: apple-pie-1`, you write `apple-pie-1`:

```bash
cd ~/learn-data/terminal
echo "THE-WORD" > answers/hidden_files.txt
```

**8. Optional.** Open the folder in your file manager and see how it handles hidden files:

- **Mac:** `open playground/hidden_files`, then press **Cmd + Shift + .** in Finder.
- **Windows (WSL):** `explorer.exe playground/hidden_files`

**9.** Go to the course window and press `v`.

## What the verifier checks

- `answers/hidden_files.txt` contains the secret word from the hidden file.

## If it fails

| What you see | Fix |
|--------------|-----|
| `cat: .hidden_note: No such file` | You are in the wrong folder. Run `pwd`. You must be inside `playground/hidden_files`. |
| `answers/hidden_files.txt not found` | You wrote it in the wrong folder. `cd ~/learn-data/terminal` and run `echo` again. |
| `answer does not match yet` | Write only the word, like `apple-pie-1`. No `The secret word is:` and no extra spaces. |
| You messed up the playground | Press `x` in the course window to reset it. |

## After you pass

Press `n` for the next item.
