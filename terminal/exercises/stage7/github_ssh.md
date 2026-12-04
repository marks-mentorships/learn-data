# Exercise: Connect to GitHub over SSH

## Goal

Add your public key to your GitHub account and make `ssh -T git@github.com` say you are authenticated. You need a free GitHub account.

## Before you start

Open a **second terminal tab**. Check your key exists: `ls ~/.ssh/id_ed25519.pub`. If not, go back to the last exercise.

## Steps

**1. Copy the public key.**

Mac:

```bash
pbcopy < ~/.ssh/id_ed25519.pub
```

WSL:

```bash
clip.exe < ~/.ssh/id_ed25519.pub
```

(or `cat ~/.ssh/id_ed25519.pub` and copy the line with your mouse).

**2. Add it to GitHub.** In a browser, open [github.com/settings/keys](https://github.com/settings/keys), click **New SSH key**, give it a title, leave the type as *Authentication Key*, paste the key, and click **Add SSH key**.

**3. Test.**

```bash
ssh -T git@github.com
```

Type `yes` if it asks about the fingerprint. You want: `Hi <you>! You've successfully authenticated, but GitHub does not provide shell access.`

The command **exits with code 1 even on success**. That is fine.

**4.** Go back to the course window and press `v`.

## What the verifier checks

- Running `ssh -T git@github.com` prints `successfully authenticated`.

If your key has a passphrase, the checker cannot type it. On Mac, run `ssh-add --apple-use-keychain ~/.ssh/id_ed25519` once. On WSL, make a key with no passphrase for this course (see the last exercise).

## If it fails

| What you see | Fix |
|--------------|-----|
| `Permission denied (publickey)` | The key is not on GitHub yet, or you pasted the wrong thing. Redo step 2 with the `.pub` file. |
| `Host key verification failed` | You typed something other than `yes`. Run `ssh -T git@github.com` again. |
| `Could not resolve hostname github.com` | No internet. |
| It works in your tab but `v` fails | Passphrase issue (see above). |

## After you pass

Press `n` to move on.
