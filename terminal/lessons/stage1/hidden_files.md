# Hidden files: `ls -la` and dotfiles

## Files that hide

Some files and folders are **hidden**. A normal `ls` skips them. In Unix-style systems (Mac and Linux), **any name that starts with a dot `.` is hidden**:

```
.zshrc    .bashrc    .git    .ssh    .env
```

These are called **dotfiles**. They are hidden because they are settings and housekeeping, not things you open every day. You will meet many of them later: your shell settings live in `.zshrc` (Mac) or `.bashrc` (WSL), and your SSH keys live in a hidden folder called `.ssh`.

Hidden does not mean secret or protected. It only means "do not clutter the normal view".

![Two lists of the same folder: plain ls shows README.txt, notes.txt and photos, while ls -a also shows the highlighted hidden entries .hidden_note and .secrets, plus dot and dot dot.](../../images/stage1/hidden_files/01_ls_vs_ls_a.png)

## Options: changing how a command works

Most commands take **options** (also called **flags**) that change what they do. Options start with a dash and come right after the command name:

```bash
$ ls -a
```

You can combine several one-letter options after a single dash:

```bash
$ ls -la
```

![The command ls -la photos split into command, option and folder, with the option highlighted as glued to the dash. Two wrong versions are crossed out: ls - la with a space, and ls photos -la with the folder before the option.](../../images/stage1/hidden_files/03_option_glue.png)

## Useful `ls` options

| Command | What it shows |
|---------|---------------|
| `ls -a` | **All** files, including hidden ones |
| `ls -l` | A **long** list: one file per line with details |
| `ls -la` | Both: long list, including hidden files |
| `ls -lh` | Long list with human-friendly sizes (`4K`, `2M`) |

## Reading `ls -la`

```bash
$ ls -la
total 24
drwxr-xr-x   5 sam  staff   160 Mar  3 10:12 .
drwxr-xr-x  12 sam  staff   384 Mar  3 10:10 ..
-rw-r--r--   1 sam  staff    42 Mar  3 10:12 .hidden_note
-rw-r--r--   1 sam  staff   118 Mar  3 10:11 notes.txt
drwxr-xr-x   3 sam  staff    96 Mar  3 10:12 photos
```

![Two ls -la lines split into columns: permissions, links, owner, group, size, date and name. A blue circle marks the leading d meaning folder on the photos line and a black circle marks the dash meaning file on the notes.txt line; the name column is highlighted.](../../images/stage1/hidden_files/02_ls_la_row.png)

From left to right on each line: permissions, a count, the owner, the group, the size in bytes, the date, and the **name**. You can ignore most of it for now. Two things to learn:

- The first letter is `d` for a **directory** (folder) and `-` for a normal file.
- The first two rows, `.` and `..`, are not real files. They are the shortcuts from the last lesson: this folder, and its parent. They show up in every folder.

![Dot dot points to the parent folder playground and a single dot, in blue, points to the current folder hidden_files, with the caption in every folder.](../../images/stage1/hidden_files/04_dot_dotdot.png)

Permissions (`rwx`) get their own lesson in stage 4.

## Mac vs WSL: small differences

- On a Mac you may see an extra file named **`.DS_Store`** in folders you opened in Finder. That is a Mac housekeeping file. Ignore it.
- On a Mac, `ls -la` may show an `@` or `+` after the permissions. Those mark extra info. Ignore it.
- In Finder, press **Cmd + Shift + .** (a period) to show or hide hidden files. On Windows, `explorer.exe .` in Ubuntu opens the folder, and Explorer usually shows dotfiles as normal files.

To open the current folder in the file manager, use `open .` on a Mac or `explorer.exe .` on WSL.

![Mac and Windows columns: Mac has a .DS_Store file, shows hidden files in Finder with Cmd, Shift and period, and opens a folder with open dot; WSL has none of that, Explorer shows dotfiles, and explorer.exe dot opens the folder.](../../images/stage1/hidden_files/06_mac_vs_wsl.png)

## Look inside a hidden folder

Hidden folders work like any other folder. Use `cd` and `ls -la` again:

```bash
$ cd .secrets
$ ls -la
```

![Moving through hidden things: from hidden_files, cd .secrets enters the highlighted .secrets folder, and ls -la shows .password.txt. Below, typing cd .se and pressing Tab completes to cd .secrets/.](../../images/stage1/hidden_files/05_hidden_folder.png)

Tab completion also works with the dot: type `cd .se` and press **Tab**.

## Common mistakes

- **`ls` shows nothing, but the folder is not empty.** All the files are hidden. Use `ls -la`.
- **`ls - la` with a space.** The option must be glued to the dash: `ls -la`.
- **Wrong order.** The folder name goes last: `ls -la photos`, not `ls photos -la`.
- **`cat` says no such file.** For a dotfile you must type the dot: `cat .hidden_note`, not `cat hidden_note`.
