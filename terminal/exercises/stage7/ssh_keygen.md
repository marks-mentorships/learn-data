# Exercise: Make an SSH key

## Goal

Create an ed25519 key pair in `~/.ssh/`. This is a real change to your home folder.

## Before you start

Open a **second terminal tab**. Then check whether you already have a key:

```bash
ls ~/.ssh
```

If you see `id_ed25519` and `id_ed25519.pub` already, you are done with the hard part. Just press `v`. **Do not overwrite them.**

## Steps

**1. Generate the key.** Use your own email, with the quotes:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

**2.** At `Enter file in which to save the key`, press **Enter**.

**3.** At `Enter passphrase`:

- **Mac:** type a passphrase you will remember (nothing shows as you type), or press Enter for none. With a passphrase, run `ssh-add --apple-use-keychain ~/.ssh/id_ed25519` afterwards so your Keychain remembers it.
- **WSL:** press **Enter twice** to leave it empty for this course. The course checker cannot type a passphrase for you, and WSL has no keychain. You can make a protected key later.

**4. Look at the public key.** It is safe to show.

```bash
cat ~/.ssh/id_ed25519.pub
```

It is one line starting with `ssh-ed25519`.

**5.** Go back to the course window and press `v`.

> **Never share `~/.ssh/id_ed25519` (no `.pub`).** That is your private key.

## What the verifier checks

- The file `~/.ssh/id_ed25519.pub` exists.

## If it fails

| What you see | Fix |
|--------------|-----|
| `No such file or directory` on `ls ~/.ssh` | Normal on a new machine. `ssh-keygen` creates the folder. |
| `already exists. Overwrite (y/n)?` | Answer `n`. You already have a key. |
| `v` says `file ... not found` | You may have typed a different file name at step 2. Run `ls ~/.ssh` to see what you made. Run `ssh-keygen` again and press Enter at the file question. |
| `command not found: ssh-keygen` | Ubuntu: `sudo apt install -y openssh-client`. |

## After you pass

Press `n` to move on.
