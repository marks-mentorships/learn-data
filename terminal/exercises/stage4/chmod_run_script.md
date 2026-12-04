# Exercise: Run a locked script

## Goal

A script is in your playground but it is not allowed to run. Give it permission, run it, and write the code it prints into an answer file.

## Before you start

Open a **second terminal window**:

- **Mac:** **Cmd + T** in Terminal.
- **Windows (WSL):** **Ctrl + Shift + T** in Windows Terminal, and make sure the new tab is **Ubuntu**.

## Steps

**1. Go to the playground.**

```bash
cd learn-data/terminal/playground/chmod_run_script
ls -l
```

Look at the permissions of `script.sh`. There is no `x` anywhere.

**2. Try to run it and watch it fail.**

```bash
./script.sh
```

You should see `permission denied`. That is expected. Mac says `zsh: permission denied: ./script.sh`. WSL says `bash: ./script.sh: Permission denied`.

**3. Give it permission to run.**

```bash
chmod +x script.sh
ls -l
```

Now `script.sh` shows `-rwxr-xr-x`. If it does not, use the number version: `chmod 755 script.sh`.

**4. Run it.**

```bash
./script.sh
```

It prints a line like `Your code is: ...`. Remember that code.

**5. Write the code into the answer file.**

Go back to the course folder and write the whole code, including the dash. Replace `CODE`:

```bash
cd ../..
echo "CODE" > answers/chmod_run_script.txt
```

Check with `pwd` that you are in `learn-data/terminal`.

**6.** Go back to the course window and press `v` to verify.

## What the verifier checks

- `script.sh` has the permissions `755` (`rwxr-xr-x`).
- `answers/chmod_run_script.txt` has the code the script printed.

## If it fails

| What you see | Fix |
|--------------|-----|
| `script.sh is mode 644, expected 755` | Run `chmod 755 script.sh` inside `playground/chmod_run_script`. |
| `permission denied` when running | You have not run `chmod +x` yet, or you ran it on a different folder. Check `ls -l`. |
| `command not found: script.sh` | You forgot `./` in front of the name. |
| `answer does not match yet` | Copy the code exactly, for example `ABC-1234`. Do not add the words "Your code is:". |
| You messed up the playground | Press `x` to reset it. |

## After you pass

Press `n` to move on.
