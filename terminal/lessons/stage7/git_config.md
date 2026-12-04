# Git: tell it who you are

## What is Git?

**Git** records the history of your project. Every time you save a snapshot (a **commit**), Git stamps it with a name and an email, so a team knows who changed what.

Git does not guess your name. You set it once, and it stays.

![A commit card with the author stamp "Sam Lee, sam@example.com" attached, showing that Git stamps every snapshot with the name and email you set.](../../images/stage7/git_config/01_commit_stamp.png)

## Is Git installed?

```bash
git --version
```

- **Mac:** it came with the Xcode command line tools from setup.
- **WSL:** Ubuntu usually has it. If not: `sudo apt update && sudo apt install -y git`.

## Set your name and email

```bash
git config --global user.name "Sam Lee"
git config --global user.email "sam@example.com"
```

- `git config` changes a Git setting.
- `--global` means "for every project on this computer". It saves to the file `~/.gitconfig` in your home folder.
- Use quotes around the name because it has a space.

![Three git config commands on the left, each writing a line into the file ~/.gitconfig on the right: name and email under [user], defaultBranch under [init].](../../images/stage7/git_config/02_gitconfig_file.png)

**Which email?** Use the one on your GitHub account. If you want to keep it private, GitHub gives you a no-reply address. Find it at github.com/settings/emails, it looks like `12345+yourname@users.noreply.github.com`.

![A person wondering which email to use, next to the GitHub emails page listing sam@example.com and the private no-reply address; the chosen one goes into user.email.](../../images/stage7/git_config/05_which_email.png)

## Read a setting back

```bash
git config --global user.name
git config --global user.email
git config --global --list
```

![The file ~/.gitconfig at the top with arrows to three project folders (blog, notes, my-app), each using the same name and email.](../../images/stage7/git_config/04_global_scope.png)

## One more setting worth having

New repos should start on a branch named `main`, which is what GitHub uses:

```bash
git config --global init.defaultBranch main
```

## Common mistakes

- **Forgot the quotes** around a name with a space: Git stores only the first word.
- **Typos in the email.** Fix by running the same command again. It overwrites.
- **Left out `--global`.** The setting then only applies inside one project, and only if you run it inside one. Run it with `--global`.

![Two columns: without quotes the name Sam Lee splits into two words, with quotes it stays one value.](../../images/stage7/git_config/03_quotes.png)

Press `n` and do the exercise.
