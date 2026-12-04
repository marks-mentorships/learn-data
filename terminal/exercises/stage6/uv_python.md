# Exercise: Install uv and Python

## Goal

Get `uv` working in a fresh terminal, then install a Python with it.

## Before you start

Open a **second terminal tab**. Mac: **Cmd + T**. Windows: **Ctrl + Shift + T**, pick **Ubuntu**.

## Steps

**1. Check if uv is already there.** You installed it during course setup, so this may already work:

```bash
uv --version
```

It should print something like `uv 0.9.5`. If it does, skip to step 3.

**2. Install uv.** Same command on Mac and WSL (from [docs.astral.sh/uv](https://docs.astral.sh/uv/getting-started/installation/)):

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

On a fresh Ubuntu with no `curl`, run `sudo apt install -y curl` first. Then **open a new terminal tab** and run `uv --version` again.

**3. Install Python.**

```bash
uv python install
```

**4. See what you got.**

```bash
uv python list --only-installed
```

**5.** Go back to the course window and press `v`.

## What the verifier checks

- The `uv` command is found on your PATH.
- `uv --version` prints a line that starts with `uv ` and a number.

## If it fails

| What you see | Fix |
|--------------|-----|
| `command not found: uv` | Open a new tab. Still missing? Run `ls ~/.local/bin` to see if uv is there, then `source ~/.zshrc` (Mac) or `source ~/.bashrc` (WSL). |
| `curl: command not found` | WSL: `sudo apt install -y curl`. |
| `v` fails but your tab works | Your PATH change may only be in the current tab. Close the tab, open a new one, check `uv --version` again, then press `v`. |

## After you pass

Stage 6 is done. You are ready for the starter courses: **dbt** and **Airflow** both begin with `uv`. Press `n` to continue.
