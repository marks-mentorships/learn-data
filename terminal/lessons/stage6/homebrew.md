# Homebrew: an app store for the terminal (Mac)

## What is a package manager?

On your phone you install apps from an app store. A **package manager** is the same idea for the terminal: one command downloads a tool, puts it in the right place, and keeps it up to date. (A **package** is just a tool that someone bundled so it is easy to install.)

On Mac the package manager is **Homebrew**. Its command is `brew`.

![Left: a phone with an app store and get buttons that install an app. Right: a terminal running brew install tree, which installs the tree tool. Same idea, different place.](../../images/stage6/homebrew/01_app_store.png)

| Command | What it does |
|---------|--------------|
| `brew install tree` | Installs a package called `tree` |
| `brew list` | Shows what you installed |
| `brew update` | Refreshes the list of available packages |
| `brew upgrade` | Updates what you installed |
| `brew uninstall tree` | Removes a package |

## Two tools you will use a lot

- **`tree`** draws a folder as a tree, so you see everything inside it at once.
- **`jq`** reads and filters JSON, a common format for data. You will meet it again in the data courses.

![Left: tree notes prints a folder as a tree with archive, ideas.txt and todo.txt. Right: jq .name user.json picks the value "sam" out of a JSON file.](../../images/stage6/homebrew/05_tree_jq.png)

## Install Homebrew

Use only the command from the official site, [brew.sh](https://brew.sh). It looks like this:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

> **Security note.** This command downloads a script from the internet and runs it right away. That is a big act of trust. **Only do this with a URL from the official site of the tool.** Never paste a command like this from a random chat message, video comment or blog.

The script asks for your Mac password. You will not see the characters while you type. That is normal. Press **Enter** to continue when it asks.

## Add `brew` to your PATH

When the install ends, the script prints **Next steps**. On a Mac with an Apple chip (M1, M2, M3 and newer), Homebrew lives in `/opt/homebrew`, which is **not** on your PATH yet. Remember PATH? It is the list of folders the shell searches for commands. These lines fix it:

```bash
echo >> ~/.zprofile
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

- The first two lines append (`>>`) the setup line to the file `~/.zprofile`, which zsh reads every time you open a terminal.
- The third line applies it to the terminal you are in right now.

![A new terminal opens, zsh reads the file ~/.zprofile, runs the brew shellenv line, and the PATH list gets /opt/homebrew/bin at the front.](../../images/stage6/homebrew/04_zprofile_load.png)

If your Mac has an Intel chip, Homebrew lives in `/usr/local` and already works. Skip this step. Not sure which chip you have? Run `uname -m`: `arm64` means Apple chip, `x86_64` means Intel.

![Running uname -m prints arm64 on Apple chips, which means Homebrew lives in /opt/homebrew and is not on PATH yet, or x86_64 on Intel, which means /usr/local and it already works.](../../images/stage6/homebrew/02_chip_check.png)

Prefer to copy the exact lines the installer printed. They are always correct for your machine.

![Two rows of PATH folders. Before: brew is not found in any of them and zsh says command not found. After: /opt/homebrew/bin is first in the list, so brew is found.](../../images/stage6/homebrew/03_path_fix.png)

## Check it works

```bash
brew --version
```

## Common mistakes

- **`zsh: command not found: brew`** right after the install: you skipped the PATH step, or you are in a terminal opened before it. Do the three lines above, or open a new terminal tab.
- **`Xcode Command Line Tools` message**: Homebrew needs them. Run `xcode-select --install` (you did this in the setup stage).
- **Do not use `sudo brew`.** Homebrew refuses to run as admin, on purpose.
- **Pasted the `$` too.** Do not type the `$` at the start of an example.

Next, press `n` and do the exercise.
