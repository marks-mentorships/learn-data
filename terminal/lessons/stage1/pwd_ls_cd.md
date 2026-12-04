# Navigate: `pwd`, `ls` and `cd`

## The terminal is a text-only file explorer

You already know how to move around your computer with Finder (Mac) or File Explorer (Windows): you double-click folders to open them and look at what is inside.

The terminal does the same thing, but with typed commands instead of clicks. At every moment the terminal is "standing" inside exactly one folder. That folder is called the **current directory** or **working directory**. (*Directory* is just another word for *folder*.)

Three commands let you find out where you are, look around, and move:

| Command | What it does | Think of it as |
|---------|--------------|----------------|
| `pwd`   | Prints where you are right now | "Where am I?" |
| `ls`    | Lists what is inside the current folder | "What is here?" |
| `cd`    | Changes to another folder | "Go there." |

![Nested boxes showing folders inside folders: Users contains sam, which contains projects, which holds photos, documents, music and notes.txt. A blue arrow marks projects as you are here, and captions say pwd shows where I am, ls shows what is here, cd goes there.](../../images/stage1/pwd_ls_cd/01_folders_inside.png)

## How to read the examples

Lines that start with `$` show something you type. **Do not type the `$`**, it is just the prompt. The lines under it are what the terminal prints back.

Press **Enter** after every command to run it.

## `pwd` — where am I?

```bash
$ pwd
/Users/sam/projects
```

The answer is a **path**: a list of folders separated by `/`. Read it from left to right: start at the top (`/`), go into `Users`, then `sam`, then `projects`.

On Windows with WSL the path looks like `/home/sam/projects`. Same idea.

![The path /Users/sam/projects drawn as boxes from the root slash down through Users, sam and projects with a blue you are here arrow, and the WSL version /home/sam/projects below it.](../../images/stage1/pwd_ls_cd/02_pwd_path.png)

## `ls` — what is here?

```bash
$ ls
photos    documents    music    notes.txt
```

You see the names of the files and folders inside the current folder. `ls` only looks. It never changes anything.

![A terminal running ls whose output photos, documents and music is circled as folders and notes.txt is circled in blue as a file, with a note that ls only looks and changes nothing.](../../images/stage1/pwd_ls_cd/03_ls_output.png)

## `cd` — go into a folder

```bash
$ cd documents
$ pwd
/Users/sam/projects/documents
```

`cd` is followed by the name of a folder that you can see in `ls`. If the command works, it prints nothing. That is normal. The terminal only speaks up when something goes wrong. To check, run `pwd`.

You can go down several folders in one go by separating them with `/`:

```bash
$ cd documents/school
```

## Going back up

Every folder has a parent folder, the one it lives inside. The special name `..` (two dots) means "the parent folder":

```bash
$ pwd
/Users/sam/projects/documents/school
$ cd ..
$ pwd
/Users/sam/projects/documents
```

![Three paths stacked: /Users/sam/projects, then after cd documents the path gains documents, then after cd school it gains school; a blue arrow labeled cd dot dot climbs back up to the documents path.](../../images/stage1/pwd_ls_cd/04_cd_down_up.png)

Three more shortcuts to remember:

| Command | Where it takes you |
|---------|--------------------|
| `cd ..` | One folder up |
| `cd ~`  | Your home folder (`~` is called "tilde") |
| `cd`    | Same as `cd ~`. Lost? Type this. |

![A vertical chain sam, projects, documents, school with school highlighted as you are here. A blue arrow labeled cd dot dot goes up one level, and a long arrow labeled cd tilde, or just cd, goes all the way to sam, the home folder.](../../images/stage1/pwd_ls_cd/05_cd_shortcuts.png)

## Two tricks that save lots of typing

- **Tab completion.** Type the first few letters of a name and press **Tab**. The terminal finishes the name for you. Press Tab twice to see all the options.
- **Up arrow.** Press the **Up arrow** key to bring back the previous command. Press it again to go further back.

![A happy stick figure beside two examples: typing cd doc then pressing Tab gives cd documents/, and pressing the up arrow key brings back the last command, cd documents.](../../images/stage1/pwd_ls_cd/06_tab_up.png)

## Common mistakes

- **`cd: no such file or directory`**: you misspelled the name, or the folder is not inside the current folder. Run `ls` to see what is really there.
- **`cd: not a directory`**: you tried to `cd` into a file. You can only `cd` into folders.
- **Spaces in names.** `cd my folder` does not work because the terminal thinks `folder` is a second thing. Use Tab completion, or put quotes around the name: `cd "my folder"`.
- **Capital letters matter.** `Documents` and `documents` are different names.
- **Lost?** Run `pwd` to see where you are, or `cd ~` to go home.

Ready? Press `n` in the course window, then open the exercise page and try it for real.
