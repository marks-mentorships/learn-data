# Exercise: Set your Git name and email

## Goal

Tell Git your name and email, globally. This changes the file `~/.gitconfig` in your real home folder, on purpose. Nothing goes in the playground.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + T**, pick Ubuntu). Check that Git exists:

```bash
git --version
```

## Steps

**1. See what is already set.** It may print nothing.

```bash
git config --global user.name
git config --global user.email
```

**2. Set your name** (use your real name, with the quotes):

```bash
git config --global user.name "Your Name"
```

**3. Set your email** (the one on your GitHub account):

```bash
git config --global user.email "you@example.com"
```

**4. Read both back.**

```bash
git config --global --list
```

**5.** Go back to the course window and press `v`.

## What the verifier checks

- `git config --global user.name` prints something.
- `git config --global user.email` prints something.

## If it fails

| What you see | Fix |
|--------------|-----|
| `git: command not found` | Mac: run `xcode-select --install`. WSL: `sudo apt install -y git`. |
| Name prints only the first word | You left out the quotes. Run step 2 again with quotes. |
| Nothing printed on step 4 | Check you typed `--global` and a correct spelling of `user.name`. |

## After you pass

Press `n` to move on.
