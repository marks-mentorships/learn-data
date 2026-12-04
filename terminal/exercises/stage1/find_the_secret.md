# Exercise: Find the secret

## Goal

Follow a trail of hidden clues across several folders. Use everything from stage 1. At the end you will find a secret word. Write it into an answer file.

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + T**, in an **Ubuntu** tab.

## Steps

**1. Go to the course folder and enter the playground.**

```bash
cd ~/learn-data/terminal/playground/find_the_secret
ls
```

You see `README.txt`, `lobby`, `garden`, `basement` and `roof`.

**2. Read the README.**

```bash
cat README.txt
```

**3. Follow the trail.**

- Start in the `lobby` and look for the hidden file.
- Each clue tells you where the next one is. Use `pwd`, `ls -la`, `cd` and `cat`.
- The clue files have names that start with a dot, so `ls` alone will not show them.
- The last clue sends you to a hidden folder. The secret word is in a file in it.

Take your time. Nothing here can break anything.

**4. Write the word.** The line says `The secret word is: ...`. Write only the word after the colon. Go back to the course folder first:

```bash
cd ~/learn-data/terminal
echo "THE-WORD" > answers/find_the_secret.txt
```

**5.** Press `v` in the course window.

## What the verifier checks

- `answers/find_the_secret.txt` contains the secret word.

## If it fails

| What you see | Fix |
|--------------|-----|
| You cannot find the clue | Run `ls -la`. Clue files start with a dot. |
| `No such file or directory` | Run `pwd` to see where you are. Clue directions start from the folder that holds the clue. |
| `answer does not match yet` | Write only the word, with no extra text. |
| You messed up the playground | Press `x` in the course window to reset it. |

## After you pass

You have finished Stage 1. Press `n` to continue. A short quiz comes next.
