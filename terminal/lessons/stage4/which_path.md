# `which`, `$PATH` and "command not found"

## How does the terminal find `ls`?

When you type `ls`, there is no folder called `ls` in front of you. The terminal looks for a program called `ls` somewhere on your computer. It needs a list of places to look.

That list is a **variable** (a named piece of text) called **`PATH`**.

## Look at your PATH

```bash
$ echo $PATH
/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
```

- `echo` prints text.
- `$PATH` means "the value of the variable PATH". The `$` in front says "give me the contents".

The value is a list of folders separated by `:`. To read it one per line:

```bash
$ echo $PATH | tr ':' '\n'
/usr/local/bin
/usr/bin
/bin
/usr/sbin
/sbin
```

![The colon-separated PATH string is piped through tr and becomes one folder per line.](../../images/stage4/which_path/02_split_path.png)

Your list will look longer and a bit different. The two systems differ:

| System | Typical start of PATH |
|--------|----------------------|
| Mac (Apple Silicon) | `/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin ...` (Homebrew folder appears once installed) |
| WSL (Ubuntu) | `/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin ...` plus Windows folders under `/mnt/c/...` |

## How the search works

You type `ls`. The terminal checks the folders **in order**, from left to right. In each one, it looks for a file named `ls`. The **first one found wins**, and the search stops.

![The command ls hops through five PATH folders from left to right and is found in /bin, so the last two folders are never checked.](../../images/stage4/which_path/01_path_search.png)

## Where is a program? `which`

```bash
$ which ls
/bin/ls
```

`which` tells you which file would run. On WSL you may see `/usr/bin/ls` instead. Same program, different location.

Related commands:

| Command | What it shows |
|---------|---------------|
| `which python3` | The path of the program that will run |
| `type ls` | Also works for aliases and built-in commands (works on both zsh and bash) |
| `command -v ls` | Like `which`, a short and reliable form (works on both) |

If the program is not on your PATH, `which` finds nothing:

| System | What you see for a missing program |
|--------|------------------------------------|
| Mac (zsh) | `hello-tl not found` |
| WSL (bash) | nothing printed at all |

![Typical PATH folder lists for Mac and WSL side by side, with the Windows /mnt/c folders highlighted on WSL, and what which hello-tl prints on each.](../../images/stage4/which_path/04_mac_vs_wsl.png)

## "command not found"

```
zsh: command not found: hello-tl         (Mac)
hello-tl: command not found             (WSL)
```

It does **not** mean the program does not exist. It means "**I looked in every folder in PATH and did not find it**". There are two usual reasons:

1. **The program is not installed.** You typo'd the name or still need to install it.
2. **It is installed, but in a folder that is not on your PATH.** The terminal cannot see it.

![A puzzled stick figure beside a command not found message: hello-tl is not in any searched PATH folder because it sits in a tools folder that is not on PATH.](../../images/stage4/which_path/03_not_found.png)

You can run a program that is not on PATH by typing its full path: `/home/sam/tools/hello-tl`. Or from inside its folder: `./hello-tl`.

## Add a folder to PATH, for now

You can add a folder to PATH **for the current terminal window only**:

```bash
$ export PATH="/home/sam/tools:$PATH"
```

Read it as: "set PATH to the tools folder, then a colon, then whatever PATH was before". Putting the new folder first means it is searched first. If you forget to add `:$PATH` at the end, you wipe the old list and even `ls` stops working. If that happens, close the window and open a new one: it comes back.

![Prepending a folder to PATH puts it first in the search row, while forgetting :$PATH leaves only that folder and then ls cannot be found.](../../images/stage4/which_path/05_prepend.png)

Close the window and the change is gone. Making it permanent is stage 5.

## Common mistakes

- **`command not found` for a program you just installed.** Open a new terminal window. The old window still has the old PATH.
- **Typing `script.sh` instead of `./script.sh`.** The current folder is usually not on PATH, on purpose.
- **Overwriting PATH** by forgetting `:$PATH`.
- **Spaces around `=`.** `PATH = "..."` does not work. Write `PATH="..."` with no spaces.

Ready? Press `n` and open the exercise.
