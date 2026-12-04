# apt: an app store for the terminal (Ubuntu / WSL)

## What is a package manager?

On your phone you install apps from an app store. A **package manager** is the same idea for the terminal: one command downloads a tool, puts it in the right place, and keeps it up to date. (A **package** is a tool that someone bundled so it is easy to install.)

On Ubuntu the package manager is **apt**.

| Command | What it does |
|---------|--------------|
| `sudo apt update` | Refreshes the list of available packages |
| `sudo apt install tree` | Installs a package called `tree` |
| `sudo apt upgrade` | Updates what you installed |
| `sudo apt remove tree` | Removes a package |

![Package flow: apt update downloads the package list from the Ubuntu servers, apt install and apt upgrade move packages from the list to your tools, and apt remove deletes one.](../../images/stage6/apt/03_command_cycle.png)

## What is `sudo`?

`sudo` means "run this one command as the administrator". Installing software changes the whole system, so Linux asks for your password first. Type your Ubuntu password. **You will not see any characters while you type.** That is normal. Press Enter.

Use `sudo` only when a guide tells you to, and only with commands you understand.

![A person points at a terminal that shows sudo apt install tree and the prompt [sudo] password for sam. Nothing appears while you type the password, and that is normal.](../../images/stage6/apt/02_sudo_password.png)

## `update` first, then `install`

`apt update` does **not** install anything. It only downloads the latest list of what exists. Always run it before you install, or apt may say `Unable to locate package`.

![Step 1, sudo apt update, downloads the list from the Ubuntu servers. Step 2, sudo apt install tree, uses that list. Skipping step 1 gives E: Unable to locate package tree.](../../images/stage6/apt/01_update_then_install.png)

## Two tools you will use a lot

- **`tree`** draws a folder as a tree, so you see everything inside it at once.
- **`jq`** reads and filters JSON, a common format for data. You will meet it again in the data courses.

```bash
sudo apt update
sudo apt install tree jq
```

Add `-y` (`sudo apt install -y tree jq`) to skip the "Do you want to continue? [Y/n]" question.

![After sudo apt install tree jq: tree project prints a folder tree with data, notes.txt and run.sh, and jq .temp city.json prints just the number 4.](../../images/stage6/apt/04_tree_jq.png)

## Common mistakes

- **`Unable to locate package`**: you forgot `sudo apt update`.
- **`Permission denied` or `are you root?`**: you forgot `sudo`.
- **`Could not get lock`**: another apt is still running. Wait a minute and try again.
- **Password does not seem to type**: it does. Terminals hide passwords on purpose.

![Three apt errors paired with their fixes: Unable to locate package means run sudo apt update, Permission denied means add sudo, and Could not get lock means wait a minute and retry.](../../images/stage6/apt/05_common_errors.png)

Next, press `n` and do the exercise.
