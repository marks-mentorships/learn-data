# Exercise: Install `tree` and `jq` with apt (WSL)

## Goal

Use `apt` to install two tools: `tree` and `jq`. This changes your real Ubuntu. Nothing goes in the playground.

## Before you start

Open a **second Ubuntu tab** in Windows Terminal (**Ctrl + Shift + T**, then pick Ubuntu). Keep the course window open.

## Steps

**1. Refresh the package list.** `sudo` runs the command as administrator, so it asks for your Ubuntu password. Nothing shows while you type. That is normal.

```bash
sudo apt update
```

**2. Install the tools.**

```bash
sudo apt install -y tree jq
```

**3. Try them.**

```bash
tree -L 1 ~
echo '{"name": "sam"}' | jq .name
```

**4.** Go back to the course window and press `v`.

## What the verifier checks

- `tree` and `jq` are both found on your PATH.

## If it fails

| What you see | Fix |
|--------------|-----|
| `Unable to locate package` | Run `sudo apt update` first, then install again. |
| `Permission denied` | Put `sudo` in front of the command. |
| `Temporary failure resolving` | No internet in WSL. Try `ping -c 1 google.com`. If it fails, restart WSL: in PowerShell run `wsl --shutdown`, then open Ubuntu again. |
| `Could not get lock` | Another apt is running. Wait a minute and retry. |

## After you pass

Press `n` to move on.
