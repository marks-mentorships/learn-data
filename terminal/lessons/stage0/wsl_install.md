# Windows setup: WSL, Ubuntu and Windows Terminal

This lesson is for Windows users. (Mac users: your version is the item called `mac_terminal`.)

## What you will install

- **WSL**, which runs a real Linux inside Windows.
- **Ubuntu**, a popular flavour of Linux. This is the terminal you will use for the whole course.
- **Windows Terminal**, a nice window to hold it. It comes with Windows 11. On Windows 10, install it from the Microsoft Store (search "Windows Terminal").

You need Windows 10 (version 2004 or newer) or Windows 11. The install takes about 10 minutes plus one restart.

![A stack of layers: Windows at the bottom, WSL (real Linux) above it, and Ubuntu with bash on top, highlighted, with a blue arrow showing it is shown in a Windows Terminal window that has an Ubuntu tab.](../../images/stage0/wsl_install/01_wsl_stack.png)

## Step 1: open PowerShell as administrator

PowerShell is Windows' own terminal. You only need it once, to install WSL.

1. Press the **Windows key**.
2. Type `PowerShell`.
3. Right-click **Windows PowerShell** and choose **Run as administrator**.
4. Click **Yes** on the popup.

The window shows a prompt that starts with `PS C:\`.

![Two terminal windows: the PowerShell one with prompt PS C:\Users\sam> is crossed out as not this one, and the Ubuntu one with prompt sam@DESKTOP:~$ is highlighted with a blue arrow saying use this one.](../../images/stage0/wsl_install/03_powershell_vs_ubuntu.png)

## Step 2: install WSL

Type this and press **Enter**:

```powershell
PS> wsl --install
```

This downloads and installs WSL and Ubuntu. It may take a few minutes. A progress bar shows up. When it says the install finished, **restart your computer**.

## Step 3: create your Ubuntu user

After the restart, an Ubuntu window opens by itself. If it does not, open the Start menu and type `Ubuntu`.

It says "Installing, this may take a few minutes". Wait. Then it asks two questions:

1. **Enter new UNIX username:** use lowercase letters, no spaces, for example `sam`.
2. **New password:** type any password you will remember.

When you type the password, **nothing appears on screen**, not even dots. That is normal. Type it, press Enter, then type it again to confirm.

Now you see a prompt like this:

```
sam@DESKTOP-4F2K:~$
```

That is **bash**, the shell in Ubuntu. The `~` means you are in your home folder, and the `$` means it is waiting for you.

![Four steps in a row: open PowerShell as administrator, run wsl --install, restart the computer, then Ubuntu asks for a username and password, ending at the prompt sam@DESKTOP-4F2K:~$ in bash.](../../images/stage0/wsl_install/02_install_steps.png)

## Step 4: use Windows Terminal

Open **Windows Terminal** from the Start menu. At the top is a small down arrow (**v**) next to the plus tab. Click it and choose **Ubuntu**.

To make Ubuntu open every time, click the arrow, then **Settings**, then set **Default profile** to **Ubuntu** and **Save**.

From now on, every time this course says "open a terminal", open **Windows Terminal, Ubuntu tab**. Not PowerShell.

![A Windows Terminal window with an Ubuntu tab, a plus and a down arrow; a blue arrow says click the arrow, and the dropdown lists PowerShell, Ubuntu and Settings, with notes to pick Ubuntu and make it the default.](../../images/stage0/wsl_install/04_windows_terminal_tabs.png)

## Step 5: check everything works

In the Ubuntu tab:

```bash
$ echo $SHELL
/bin/bash
```

You should see `/bin/bash`.

Now update Ubuntu's list of software and install updates:

```bash
$ sudo apt update && sudo apt upgrade -y
```

`sudo` means "run this as administrator". It asks for the password you chose in step 3. `apt` is Ubuntu's app installer. The command can take a few minutes the first time. `&&` means "then run the next command if this one worked".

Optional check: in PowerShell, `wsl -l -v` lists your Linux installs. Ubuntu should show `VERSION 2`.

## Useful Windows Terminal keys

| Keys | What they do |
|------|--------------|
| **Ctrl + Shift + T** | New tab |
| **Ctrl + Shift + W** | Close the tab |
| **Ctrl + Shift + C** | Copy |
| **Ctrl + Shift + V** | Paste |
| **Ctrl + C** | Stop the command that is running |

## One more useful command

```bash
$ explorer.exe .
```

This opens the current Linux folder in Windows File Explorer. The `.` means "this folder". (On a Mac the same job is done by `open .`.)

## Common mistakes

- **`wsl` is not recognized.** You are on an old Windows version. Update Windows, then try again.
- **Error about virtualization.** Your PC needs "virtualization" turned on in its BIOS settings. Search the web for your PC model and "enable virtualization".
- **You are in PowerShell, not Ubuntu.** If the prompt starts with `PS C:\`, you are in PowerShell. Switch to the Ubuntu tab, whose prompt looks like `sam@DESKTOP:~$`.
- **Do not work in `/mnt/c`.** That is your Windows C: drive. It is slow and confusing for now. Stay in your Ubuntu home folder (`~`).

![A Linux folder tree: home then sam, highlighted and marked tilde, stay here; and mnt then c, which is the Windows C: drive, marked with a blue no sign and the words slow, confusing.](../../images/stage0/wsl_install/05_home_vs_mnt_c.png)

Done? Press `n` to continue.
