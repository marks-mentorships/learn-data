# Exercise: Teach the terminal a new place

## Goal

The program `hello-tl` lives in a folder that is not on your PATH. Make the terminal find it, run it by name, and write down the code it prints.

## Before you start

Open a **second terminal window**:

- **Mac:** **Cmd + T** in Terminal.
- **Windows (WSL):** **Ctrl + Shift + T** in Windows Terminal, and make sure the new tab is **Ubuntu**.

**Important:** do every step in this **one** window. The PATH change you make lasts only for this window.

## Steps

**1. Go to the playground.**

```bash
cd learn-data/terminal/playground/which_path
ls
ls tools
```

You will see a folder `tools` with a program `hello-tl` inside.

**2. See that the terminal cannot find it.**

```bash
hello-tl
```

You should see `command not found`. Mac: `zsh: command not found: hello-tl`. WSL: `hello-tl: command not found`.

**3. Look at your PATH.**

```bash
echo $PATH | tr ':' '\n'
which ls
```

The `tools` folder is not in the list.

**4. Add the folder to PATH, for this window only.**

`$PWD` means "the folder I am in now". Run this from `playground/which_path`:

```bash
export PATH="$PWD/tools:$PATH"
```

Check it worked:

```bash
echo $PATH | tr ':' '\n' | head -3
```

The first line should end with `which_path/tools`.

**5. Run it by name and ask where it lives.**

```bash
hello-tl
which hello-tl > where.txt
cat where.txt
```

`hello-tl` prints a code like `TOOL-...`. `where.txt` should show the full path to the program.

**6. Write the code into the answer file.**

Go back to the course folder and write the code. Replace `CODE`:

```bash
cd ../..
echo "CODE" > answers/which_path.txt
```

**7.** Go back to the course window and press `v` to verify.

## What the verifier checks

- `answers/which_path.txt` contains the code that `hello-tl` printed.
- `playground/which_path/where.txt` shows the path of `hello-tl`, which proves that `which` found it.

## If it fails

| What you see | Fix |
|--------------|-----|
| `command not found` at step 5 | Re-run the `export PATH=...` command from inside `playground/which_path`. Check there is a `:` and `$PATH` at the end. |
| You opened a new window and it stopped working | The PATH change only lives in one window. Start again from step 4 in the new window. |
| `where.txt is missing or does not match` | Run `which hello-tl > where.txt` inside `playground/which_path`, after step 4. |
| Even `ls` stops working | You left out `:$PATH` at the end. Close the window, open a new one, and redo steps 1 to 6. |
| You messed up the playground | Press `x` to reset it. |

## After you pass

Press `n` to move on.
