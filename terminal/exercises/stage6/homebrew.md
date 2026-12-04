# Exercise: Install Homebrew, `tree` and `jq` (Mac)

## Goal

Install Homebrew, make sure `brew` is on your PATH, then install two tools: `tree` and `jq`. This changes your real Mac. Nothing goes in the playground.

## Before you start

Open a **second terminal tab** (**Cmd + T**). Keep the course window open.

Back up your zsh files first, in case something goes wrong. If a file does not exist yet, `cp` prints an error. That is fine:

```bash
cp ~/.zprofile ~/.zprofile.bak
```

## Steps

**1. Check if you already have it.**

```bash
brew --version
```

If it prints a version, skip to step 4.

**2. Install Homebrew.** Copy the command from [brew.sh](https://brew.sh) (the lesson shows it too):

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Enter your Mac password when asked (nothing appears as you type) and press Enter to continue. This takes a few minutes.

**3. Add `brew` to your PATH** (Apple chip Macs). Run the lines the installer printed under **Next steps**. They look like this:

```bash
echo >> ~/.zprofile
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

Check:

```bash
brew --version
```

**4. Install `tree` and `jq`.**

```bash
brew install tree jq
```

**5. Try them.**

```bash
tree -L 1 ~
echo '{"name": "sam"}' | jq .name
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `brew`, `tree` and `jq` are all found on your PATH, in a fresh login shell.

## If it fails

| What you see | Fix |
|--------------|-----|
| `brew: command not found` | You skipped step 3. Run the three lines, then open a new tab and run `brew --version`. |
| `tree` or `jq` not found | Run `brew install tree jq` again and read the last lines of its output. |
| Install script stops with an error about permissions | Make sure your Mac user is an administrator (System Settings, Users & Groups). |
| Everything works in your tab but `v` fails | Check that `~/.zprofile` contains the `brew shellenv` line: `cat ~/.zprofile` |

## After you pass

Press `n` to move on.
