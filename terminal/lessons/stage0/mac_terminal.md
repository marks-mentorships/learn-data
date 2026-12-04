# Mac setup: Terminal, zsh and Xcode tools

This lesson is for Mac users. (Windows users: your version is the next item called `wsl_install`.)

## Open Terminal

Your Mac already has a terminal. It is an app called **Terminal**.

1. Press **Cmd + Space**. This opens Spotlight, the Mac search box.
2. Type `Terminal`.
3. Press **Enter**.

![Three steps: press the Cmd and Space keys, type Terminal into the Spotlight search box, press Enter, and a new Terminal window opens.](../../images/stage0/mac_terminal/01_open_spotlight.png)

A window opens with a short line of text. That line is your **prompt**. It looks something like this:

```
sam@MacBook-Pro ~ %
```

Your name and computer name will be different. The `~` means you are in your home folder. The `%` means the shell is waiting for you.

![A small folder tree with Users, then sam highlighted as the current spot with Desktop and Music inside it, next to the prompt sam@MacBook-Pro ~ % and a blue arrow showing that the tilde means the home folder /Users/sam.](../../images/stage0/mac_terminal/02_home_tilde.png)

**Keep it in the Dock.** You will use Terminal every day. Right-click its icon in the Dock, then choose **Options**, then **Keep in Dock**.

## Your shell is zsh

Since 2019 every new Mac uses a shell called **zsh** (say "zee-shell"). Check it yourself:

```bash
$ echo $SHELL
/bin/zsh
```

`echo` prints text. `$SHELL` is a name the shell fills in with the shell you are using. You should see `/bin/zsh`. If you see `/bin/bash`, you have an older Mac setup. Nearly everything in this course still works.

![The command echo $SHELL turns into echo /bin/zsh when the shell fills in the name, and then echo prints /bin/zsh. Notes say a new Mac shows /bin/zsh and an old Mac shows /bin/bash.](../../images/stage0/mac_terminal/03_echo_shell.png)

## Install the Xcode command line tools

Programmers' tools such as `git` and `make` come in a free bundle from Apple called the **Xcode Command Line Tools**. Many things you install later need it.

Run:

```bash
$ xcode-select --install
```

- A popup window appears. Click **Install**, then **Agree**.
- Wait. It downloads a few hundred megabytes and can take several minutes. Do not close the window.
- If a popup says the software is not available or you see `command line tools are already installed`, you are done. Move on.

![A box called command line tools holding git and make, next to the steps: run xcode-select --install, click Install and Agree, wait, then check with xcode-select -p, which prints /Library/Developer/CommandLineTools, and git --version.](../../images/stage0/mac_terminal/04_xcode_tools.png)

When it finishes, check that it worked:

```bash
$ xcode-select -p
/Library/Developer/CommandLineTools
```

and:

```bash
$ git --version
git version 2.39.3 (Apple Git-145)
```

Your version number may be different. Any version number is fine.

## Useful Terminal keys

| Keys | What they do |
|------|--------------|
| **Cmd + T** | New tab |
| **Cmd + N** | New window |
| **Cmd + W** | Close the tab |
| **Cmd + K** | Clear the screen |
| **Ctrl + C** | Stop the command that is running |

## Common mistakes

- **`command not found: xcode-select`**: you probably made a typo. It has a dash in the middle: `xcode-select`.
- **Typing a password shows nothing.** Some commands ask for your Mac password. While you type, nothing appears, not even dots. That is a security feature. Type it anyway and press Enter.
- **The popup never appears.** Look for it behind other windows, or run the command again.

![A worried stick figure beside a terminal that says Password: with an empty highlighted space and a blue cursor, labeled nothing shows, and the notes no dots, no stars, type it then enter.](../../images/stage0/mac_terminal/05_password_invisible.png)

Done? Press `n` to continue.
