# The GitHub CLI: `gh`

## What is `gh`?

`git` works with your code history. **`gh`** is a separate tool that talks to the GitHub website for you: create repos, open pull requests, check issues, all from the terminal. It also logs you in once, so Git and GitHub work together smoothly.

![Two tools side by side: git keeps the history of your code as commits, gh talks to the GitHub website for repos, pull requests and issues. Both are used from your terminal.](../../images/stage7/gh_auth/01_git_vs_gh.png)

## Install

**Mac:**

```bash
brew install gh
```

**WSL (Ubuntu), quick way:**

```bash
sudo apt update
sudo apt install -y gh
```

Then check the version: `gh --version`. Ubuntu's own package can be **old** (Ubuntu 22.04 ships a very old `gh`, and `gh auth login` may be missing features). If the version is older than about 2.40, or `gh` is not found, use GitHub's official apt repository instead. These are the steps from [cli.github.com](https://github.com/cli/cli/blob/trunk/docs/install_linux.md):

![Install gh on Mac with brew, or on WSL with apt; then run gh --version and, if it is older than 2.40 or missing, use the official apt repository from cli.github.com.](../../images/stage7/gh_auth/02_install.png)

```bash
(type -p wget >/dev/null || (sudo apt update && sudo apt install wget -y)) \
	&& sudo mkdir -p -m 755 /etc/apt/keyrings \
	&& out=$(mktemp) && wget -nv -O$out https://cli.github.com/packages/githubcli-archive-keyring.gpg \
	&& cat $out | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
	&& sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
	&& sudo mkdir -p -m 755 /etc/apt/sources.list.d \
	&& echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
	&& sudo apt update \
	&& sudo apt install gh -y
```

What it does, in plain words: it downloads GitHub's signing key (so apt can check the downloads are real), adds GitHub's package list to your system, and installs `gh` from there. The `\` at the end of a line means "the command continues on the next line".

> **Security note.** This command gives `sudo` power to a long script. Copy it only from the official page, [cli.github.com](https://cli.github.com), never from a chat or video comment. Same rule as `curl | sh`: official URLs only.

## Log in

```bash
gh auth login
```

It asks a few questions. Use the arrow keys and Enter:

1. **Where do you use GitHub?** `GitHub.com`
2. **Preferred protocol for Git operations?** `SSH` (you have a key already). If it offers to upload a key, pick your existing `id_ed25519.pub`.
3. **Title for your SSH key?** Press Enter.
4. **How would you like to authenticate?** `Login with a web browser`.
5. It shows a **one-time code**. Copy it, press Enter, and the browser opens. Paste the code there and click authorize.

![The questions gh auth login asks and the answers to pick: GitHub.com, SSH, press Enter for the key title, and Login with a web browser; a one-time code comes next.](../../images/stage7/gh_auth/03_login_questions.png)

On WSL the browser may not open by itself. Open the URL it prints (`github.com/login/device`) in Windows, and enter the code.

![The one-time code A1B2-C3D4 shown in the terminal is pasted into the github.com/login/device page in the browser, then you click Authorize.](../../images/stage7/gh_auth/04_device_code.png)

## Check

```bash
gh auth status
```

You want `Logged in to github.com account <your-name>`.

![A happy person next to the output of gh auth status: a check mark and Logged in to github.com account your-name.](../../images/stage7/gh_auth/05_status.png)

## Common mistakes

- **Pasted a token into the prompt by mistake.** Use "Login with a web browser". Never share a token.
- **The code expired.** Run `gh auth login` again. The code lasts a few minutes.
- **`gh: command not found` after the install.** Open a new tab.

![Three common mistakes and their fixes: a pasted token (use the web browser login), an expired code (run gh auth login again), and gh not found (open a new tab).](../../images/stage7/gh_auth/06_mistakes.png)

Press `n` and do the exercise.
