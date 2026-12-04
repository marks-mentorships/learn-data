# WSL and the Windows file system

There is no exercise here. Read it once. It saves you hours of pain later.

## Two computers' worth of files

With WSL you have **two separate file systems** on one PC:

| | Windows files | Ubuntu (WSL) files |
|---|---|---|
| Looks like | `C:\Users\sam\Documents` | `/home/sam/projects` |
| Seen from Ubuntu | `/mnt/c/Users/sam/Documents` | `~` (your home folder) |
| Fast from Ubuntu? | **Slow** | **Fast** |

Your C: drive shows up inside Ubuntu at `/mnt/c`. (`mnt` is short for *mounted*: plugged in.) So `cd /mnt/c/Users` takes you into Windows folders.

![Two sets of files on one PC. Windows files at C:\Users\sam\Documents appear in Ubuntu as /mnt/c/Users/sam/Documents and are slow. Ubuntu files at /home/sam/projects appear as ~/projects and are fast.](../../images/stage6/wsl_filesystem/01_two_filesystems.png)

## Rule: keep your projects in `~`

Tools like Git, dbt, Python and Airflow open thousands of tiny files. Reading Windows files from Ubuntu is **much slower** than reading Ubuntu's own files. Git commands that take a second in `~` can take half a minute in `/mnt/c`. Some tools also break on file permissions there.

![The same git status command takes about one second in ~/projects/shop and up to half a minute in /mnt/c/Users/sam/shop. The takeaway is to keep projects in the home folder.](../../images/stage6/wsl_filesystem/02_speed.png)

So:

```bash
mkdir -p ~/projects
cd ~/projects
```

Clone and create every project under `~/projects`. Do **not** put them in `/mnt/c/Users/...` or in your Windows Documents or Desktop folder.

![A folder tree from the root. The left branch home, sam, projects is highlighted as the fast place to keep projects. The right branch mnt, c, Users, sam, Documents is the slow Windows drive.](../../images/stage6/wsl_filesystem/03_path_tree.png)

## Open your Ubuntu files in Windows File Explorer

```bash
explorer.exe .
```

The `.` means "this folder". The `.exe` ending is on purpose: you are starting a Windows program from Ubuntu. You can also type `\\wsl$` in the File Explorer address bar to browse all your Ubuntu files.

For code, do not edit through `\\wsl$` paths with random Windows programs. Use VS Code with the WSL extension (next section).

![Running explorer.exe dot in an Ubuntu terminal opens a Windows File Explorer window at \\wsl$\Ubuntu\home\sam\projects showing the shop and notes folders and report.txt.](../../images/stage6/wsl_filesystem/04_explorer.png)

## Remote-WSL: the editor on Windows, the files on Ubuntu

From an Ubuntu terminal, in a project folder:

```bash
code .
```

VS Code (installed on Windows) opens with the **WSL: Ubuntu** label bottom-left. The editor window is Windows, but it reads, saves and runs everything **inside Ubuntu**. That is Remote-WSL, the **WSL** extension you installed. You get Windows comfort with Linux speed.

## Copying between the two

```bash
cp /mnt/c/Users/sam/Downloads/data.csv ~/projects/      # Windows to Ubuntu
cp ~/projects/report.txt /mnt/c/Users/sam/Desktop/      # Ubuntu to Windows
```

Find your Windows username with `ls /mnt/c/Users`. Windows file names are case-insensitive and Linux ones are case-sensitive. `Data.csv` and `data.csv` are two files in Ubuntu.

![Copying between the two sides. cp /mnt/c/Users/sam/Downloads/data.csv ~/projects/ brings a file from Windows to Ubuntu, and cp ~/projects/report.txt /mnt/c/Users/sam/Desktop/ sends one back.](../../images/stage6/wsl_filesystem/05_copy_between.png)

## Common mistakes

- **Cloning into `/mnt/c/...`** because that is where the terminal started. Always `cd ~` first.
- **Spaces in Windows paths.** `cd /mnt/c/Program Files` fails. Use quotes: `cd "/mnt/c/Program Files"`.
- **Opening `\\wsl$` files with Windows Git or Python.** Use the Linux ones inside Ubuntu.

Press `n` to continue.
