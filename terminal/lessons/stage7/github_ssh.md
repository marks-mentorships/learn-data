# Give GitHub your public key

## The idea

You made a key pair. Now you hand GitHub the **public** half (the padlock). From then on, GitHub trusts any computer that has the matching **private** half. No password prompts.

> Only the file ending in `.pub` goes to GitHub. Never copy the private key.

![Your computer proves it holds the private key; GitHub checks its list of saved public keys (MacBook, Windows WSL) and finds a match, so no password is asked.](../../images/stage7/github_ssh/01_key_match.png)

## Step 1: copy the public key

**Mac.** `pbcopy` puts a file's content on your clipboard. The `<` feeds the file into it:

```bash
pbcopy < ~/.ssh/id_ed25519.pub
```

**WSL.** Either print it, then select the line with your mouse and copy it:

```bash
cat ~/.ssh/id_ed25519.pub
```

Or send it to the Windows clipboard:

```bash
clip.exe < ~/.ssh/id_ed25519.pub
```

Copy the whole line, from `ssh-ed25519` to your email, with no extra spaces or line breaks.

![Three ways to get the public key into the clipboard: pbcopy on Mac, clip.exe on WSL, or cat the file and select the line with the mouse.](../../images/stage7/github_ssh/02_copy_key.png)

## Step 2: add it on GitHub

![Four boxes joined by arrows: your profile picture, Settings, SSH and GPG keys, New SSH key.](../../images/stage7/github_ssh/03_settings_path.png)

1. Sign in at github.com. Click your **profile picture**, then **Settings**.
2. In the sidebar, click **SSH and GPG keys**.
3. Click **New SSH key**.
4. **Title:** a label for this computer, like `MacBook` or `Windows WSL`.
5. **Key type:** *Authentication Key*.
6. **Key:** paste (Cmd + V on Mac, Ctrl + V or right-click on Windows).
7. Click **Add SSH key**. GitHub may ask for your password.

![The GitHub Add new SSH key form: a title such as MacBook, key type Authentication Key, the pasted ssh-ed25519 public key, and the Add SSH key button.](../../images/stage7/github_ssh/04_form.png)

## Step 3: test the connection

```bash
ssh -T git@github.com
```

- `ssh` connects to another computer. `-T` means "do not open a shell, just test".
- `git@github.com` is the standard address for Git over SSH. The user is always `git`, not your name.

![The command ssh -T git@github.com taken apart: ssh connects, -T tests without a shell, git is always the user, github.com is the host. Below it, the success message.](../../images/stage7/github_ssh/05_ssh_test.png)

**The first time**, SSH does not know GitHub yet and asks:

```
The authenticity of host 'github.com' can't be established.
ED25519 key fingerprint is SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU.
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

Check the fingerprint matches the one in GitHub's docs, then type `yes` and press Enter.

![The first-connection prompt asking to continue connecting: compare the fingerprint with GitHub docs, then type yes and press Enter.](../../images/stage7/github_ssh/06_first_time.png)

**Success looks like:**

```
Hi your-username! You've successfully authenticated, but GitHub does not provide shell access.
```

> **Exit code 1 is normal.** After that message, the command reports "failed" (exit code 1) because GitHub does not give you a shell. If you see "successfully authenticated", it worked. Do not worry about the exit code.

## Common mistakes

- **`Permission denied (publickey)`.** GitHub does not know your key. Re-do step 2, check you pasted the `.pub` line and that you ran `ssh -T git@github.com` (user `git`).
- **Pasted the private key.** GitHub rejects it. If you pasted it anywhere public, treat it as leaked: make a new pair.
- **Key has a passphrase but is not in the agent.** SSH cannot ask in some situations. Run `ssh-add ~/.ssh/id_ed25519` (Mac: add `--apple-use-keychain`).
- **Corporate network or school Wi-Fi blocks port 22.** Ask your admin, or ask in class.

![A puzzled person facing the message Permission denied (publickey), with a checklist of four things to check.](../../images/stage7/github_ssh/07_denied.png)

Press `n` and do the exercise.
