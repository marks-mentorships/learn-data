# Better terminal apps

**This lesson is optional.** There is no exercise. The terminal app that came with your computer works fine. This lesson shows the popular upgrades.

A **terminal app** (or *terminal emulator*) is the window you type in. The shell (zsh or bash) is the program running inside it. You can change the window without changing the shell, so everything you learned still works.

![Three terminal windows, Terminal.app, iTerm2 and Warp, each running the same zsh shell inside. You can change the window without changing the shell.](../../images/stage6/terminal_apps/01_window_vs_shell.png)

## Mac

Your Mac ships with **Terminal.app**. Two popular replacements:

| App | What is good about it | Install |
|-----|-----------------------|---------|
| **iTerm2** | Split panes (several terminals in one window), search, great color themes, hotkey window | `brew install --cask iterm2` |
| **Warp** | Modern look, clickable command blocks, AI suggestions. Needs a free account to sign in | `brew install --cask warp` |

`--cask` is how Homebrew installs normal apps (the ones with windows), not just command line tools. Or download them from [iterm2.com](https://iterm2.com) and [warp.dev](https://www.warp.dev).

![Left: brew install tree installs a command line tool with no window. Right: brew install --cask iterm2 installs a normal app with its own window.](../../images/stage6/terminal_apps/05_cask_vs_tool.png)

**iTerm2 tips:**
- **Cmd + D** splits the window side by side. **Cmd + Shift + D** splits it top and bottom.
- Settings, then Profiles, then Colors lets you pick a color preset.

![iTerm2 splits: Cmd plus D puts two panes side by side, and Cmd plus Shift plus D puts two panes top and bottom.](../../images/stage6/terminal_apps/02_iterm_split.png)

Nothing to migrate. iTerm2 and Warp both run your zsh and read your `~/.zshrc`.

## Windows

Use **Windows Terminal**. It is the app from the WSL install stage. If you do not have it, install it free from the Microsoft Store.

- **Ctrl + Shift + T** opens a new tab. Use the down arrow next to the `+` to pick **Ubuntu** (not PowerShell).
- **Ctrl + Shift + D** opens a second Ubuntu tab in the same window.
- **Make Ubuntu open by default.** Settings, then Startup, then Default profile: pick **Ubuntu**.
- **Copy and paste:** **Ctrl + Shift + C** and **Ctrl + Shift + V** work. Right-click also pastes.
- Settings, then Appearance and Color schemes change the look.

![A Windows Terminal window with an Ubuntu tab, a plus button and a drop-down list of PowerShell, Command Prompt and Ubuntu. Pick Ubuntu. Ctrl plus Shift plus T opens a new tab.](../../images/stage6/terminal_apps/03_windows_terminal_tabs.png)

## Which one?

Do not spend long on this. Pick one, keep it for a few weeks, then decide if you want something else. A new terminal app will never fix a typo in a command.

![Keyboard shortcuts side by side. Mac iTerm2: Cmd D for another terminal, Cmd C to copy, Cmd V to paste. Windows Terminal with Ubuntu: Ctrl Shift D, Ctrl Shift C and Ctrl Shift V.](../../images/stage6/terminal_apps/04_keys_mac_vs_windows.png)

Press `n` to continue.
