# Welcome to the terminal

## Why this course exists

Almost every tool that programmers and data people use has a text window at its heart: dbt, Airflow, Spark, Git, Python. You type a short command, press Enter, and something happens.

That text window can look scary the first time. It is not. By the end of this course you will move around your computer, create and edit files, search them, install tools and set up your own shortcuts, all by typing.

You do not need any experience. We start from zero.

## Three words you need

**Terminal.** The app that gives you the text window. On a Mac it is called *Terminal*. On Windows we use *Windows Terminal*. It is just a window: it does nothing on its own.

**Shell.** The program running inside the window. It reads what you type, runs it, and prints the answer. Think of the terminal as the *screen* and the shell as the *brain* behind it.

![A hand-drawn terminal window labeled the screen, with an arrow labeled you type going to a shell box labeled the brain, and a blue arrow labeled answer coming back.](../../images/stage0/welcome/01_terminal_vs_shell.png)

| | Mac | Windows (WSL) |
|---|-----|---------------|
| App you open | Terminal | Windows Terminal |
| Shell inside it | **zsh** | **bash** |

zsh and bash are very close cousins. Almost every command in this course works the same in both. Where something differs, the lesson will show both versions.

![Side by side columns: on Mac the app is Terminal, the shell is zsh and the prompt ends with a percent sign; on Windows the app is Windows Terminal, the shell is bash in Ubuntu and the prompt ends with a dollar sign. A blue arrow labeled same commands joins them.](../../images/stage0/welcome/02_mac_vs_windows.png)

**Prompt.** The short piece of text at the start of the line that says "I am ready, type something". It usually shows your user name, your computer name and the folder you are in, and ends with `%` (zsh) or `$` (bash):

```
sam@MacBook-Pro ~ %
```

```
sam@DESKTOP-4F2K:~$
```

![A Mac prompt broken into parts: sam is you, MacBook-Pro is your computer, the tilde is your folder, and the percent sign means ready. Below it a Windows bash prompt that ends with a dollar sign.](../../images/stage0/welcome/03_prompt_parts.png)

## Windows students: what is WSL?

Windows has its own terminal language, but most tools in the data world expect a Linux-style terminal, the same style a Mac uses. **WSL** (Windows Subsystem for Linux) gives you a real Linux inside Windows. You install it once, and from then on you use the **Ubuntu** terminal. After setup, Windows and Mac students follow the same lessons.

## How to read the examples

Lines that start with `$` show something you type. **Do not type the `$`**, it is just the prompt. Lines under it are what the terminal prints back.

```bash
$ echo hello
hello
```

Press **Enter** after every command to run it. A command that works usually prints nothing. That is normal. The terminal speaks up when something goes wrong.

![A stick figure points at a terminal where the dollar sign is crossed out and only echo hello is highlighted as what you type, followed by an enter key, with the answer hello printed below.](../../images/stage0/welcome/04_dont_type_dollar.png)

## The keys that differ

| What you want | Mac | Windows Terminal (WSL) |
|---------------|-----|------------------------|
| New tab | **Cmd + T** | **Ctrl + Shift + T** |
| Close tab | **Cmd + W** | **Ctrl + Shift + W** |
| Copy text | **Cmd + C** | **Ctrl + Shift + C** |
| Paste text | **Cmd + V** | **Ctrl + Shift + V** |
| Stop a running command | **Ctrl + C** | **Ctrl + C** |

Yes, on a Mac you use **Cmd** for copy and **Ctrl** for stop. On Windows, **Ctrl + C** means "stop" while a command is running, so copying uses **Ctrl + Shift + C**.

## How this course works

1. Open the course with `terminal-learn`. It shows one item at a time: a **lesson** (reading) or an **exercise** (practice).
2. Read the lesson. Open the exercise page. The course window is busy, so do the exercise in a **second terminal tab**.
3. Exercises happen inside a safe sandbox folder called `playground/`. You cannot break your computer there.
4. Go back to the course window and press **v** to check your work. If it fails, it tells you what is missing.
5. Stuck? Press **h** for a hint. There are three hints, each a little more helpful. Press **x** to reset the exercise and start fresh.
6. Press **n** for the next item.

![A row of four boxes: read lesson, do exercise in a second tab, press v to check, press n for the next item, with a blue arrow looping back from check to the exercise if it fails, and small notes that h gives a hint and x resets.](../../images/stage0/welcome/05_course_loop.png)

Tip: **everyone gets stuck in the terminal**, including people who have used it for twenty years. Making mistakes is how you learn it.

Ready? Press `n`.
