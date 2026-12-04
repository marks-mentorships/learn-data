# Exercise: Follow the paths

## Goal

Read three notes by using **relative** paths (`..`) and one **absolute** path. Each note holds one word of a secret code. Write the code into an answer file.

## Before you start

The course window is busy, so **open a second terminal tab** for the exercise:

- **Mac:** press **Cmd + T** in Terminal.
- **Windows (WSL):** press **Ctrl + Shift + T** in Windows Terminal, and make sure the new tab is **Ubuntu**.

## Steps

**1. Go to the course folder** (the `learn-data/terminal` folder from setup):

```bash
cd ~/learn-data/terminal
```

Check with `pwd`. The path should end with `learn-data/terminal`.

**2. Go to the tent.**

```bash
cd playground/paths/camp/tent
pwd
```

Look at the path `pwd` prints. That is an absolute path.

**3. Read the first note, using `.` (here).**

```bash
cat ./start.txt
```

It tells you where note 1 is.

**4. Read note 1 with a relative path.**

From the tent, the path is up one folder, then into `fire`:

```bash
cat ../fire/note1.txt
```

Write down word 1.

**5. Read note 2 with a relative path.** Note 1 gives directions starting from the `fire` folder, so first move there:

```bash
cd ../fire
cat ../../river/bridge/note2.txt
```

`../..` goes up two folders (from `camp/fire` to `playground/paths`). Then it goes down into `river`, then `bridge`.

Write down word 2.

**6. Read note 3 with an absolute path.** Go to the bridge and ask where you are:

```bash
cd ../../river/bridge
pwd
```

Copy what `pwd` printed (select it, then **Cmd + C** on Mac or **Ctrl + Shift + C** on WSL). Paste it after `cat`, then edit the end so it points to `cabin/note3.txt` instead of `river/bridge`. Paste with **Cmd + V** on Mac or **Ctrl + Shift + V** on WSL. The finished command starts with `/`.

Write down word 3.

**7. Practise the shortcuts.**

```bash
cd ~
pwd
cd -
pwd
```

`cd ~` took you home. `cd -` took you back to where you were before.

**8. Write your answer.** Go back to the course folder and join the three words with dashes. If the words were `a`, `b` and `c`, you would write `a-b-c`:

```bash
cd ~/learn-data/terminal
echo "word1-word2-word3" > answers/paths.txt
```

**9.** Go back to the course window and press `v`.

## What the verifier checks

- `answers/paths.txt` contains the three words from the notes, joined by dashes.

## If it fails

| What you see | Fix |
|--------------|-----|
| `No such file or directory` | Run `pwd` and `ls`. Relative paths start from the folder you are in. |
| `answers/paths.txt not found` | You wrote the file in the wrong folder. `cd ~/learn-data/terminal` first, then run `echo` again. |
| `answer does not match yet` | Check each word and the dashes. No spaces, all lowercase. |
| You messed up the playground | Press `x` in the course window to reset. |

## After you pass

Press `n` for the next item.
