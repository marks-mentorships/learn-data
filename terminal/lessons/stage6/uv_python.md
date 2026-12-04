# uv: Python without the pain

## What is uv?

**Python** is the language used by the dbt and Airflow courses. Installing the right Python, and keeping each project's libraries apart, is where many beginners get stuck.

**uv** is one fast tool that does all of it:

| Command | What it does |
|---------|--------------|
| `uv --version` | Shows it is installed |
| `uv python install` | Downloads a Python for you. No system changes, no `sudo` |
| `uv venv` | Makes a **virtual environment**: a private folder of libraries for one project |
| `uv pip install requests` | Installs a Python library into that environment |

You already installed uv in the README to set up this course. This stage makes sure it works, then gets Python.

![uv in the middle with three arms: uv python install gives you a Python, uv venv makes a .venv folder, and uv pip install requests adds libraries. None of it needs sudo.](../../images/stage6/uv_python/01_uv_does_all.png)

## Install uv

The official command from [docs.astral.sh/uv](https://docs.astral.sh/uv/getting-started/installation/), the same on Mac and WSL:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

How to read it: `curl` downloads the script (`-LsSf` means: follow redirects, stay quiet, fail loudly). The `|` pipe feeds it straight into `sh`, which runs it.

![The command curl -LsSf with the astral.sh URL piped into sh. curl downloads the script as text, the pipe feeds it to sh, and sh runs it. Only use a URL from the official site.](../../images/stage6/uv_python/03_curl_pipe.png)

> **Security note.** `curl ... | sh` runs a script from the internet without you reading it first. Only do this with a URL from the tool's **official** site. Never use one from a random post, chat or video. If you want to read it first, open `https://astral.sh/uv/install.sh` in a browser.

No `curl` on a fresh WSL Ubuntu? Run `sudo apt install -y curl` first.

The installer puts uv in `~/.local/bin` and adds that folder to your PATH in your shell config. **Open a new terminal tab** after it finishes.

![PATH is searched left to right and starts with ~/.local/bin, where the uv program lives. uv keeps its own Python in ~/.local/share/uv/python and leaves the system Python in /usr/bin untouched.](../../images/stage6/uv_python/04_where_it_lives.png)

## Install Python with uv

```bash
uv python install
```

This downloads the latest Python and keeps it in uv's own folder. Your system Python is not touched. To see Pythons that uv can use:

```bash
uv python list --only-installed
```

## What comes next

uv is the first thing the other courses ask for. When you start **dbt** or **Airflow**, you will run `uv venv` and `uv pip install ...` right away.

![Two project folders, learn_dbt and learn_airflow, each with its own .venv folder holding different libraries: dbt-core in one and apache-airflow in the other.](../../images/stage6/uv_python/02_venv_per_project.png)

## Common mistakes

- **`command not found: uv`.** The terminal was open before the install. Open a new tab, or run `source ~/.zshrc` (Mac) or `source ~/.bashrc` (WSL).
- **`curl: command not found` (WSL).** `sudo apt install -y curl`.
- **Using `sudo` with the installer.** Do not. uv installs into your home folder.

![A tab opened before the install says zsh: command not found: uv, while a new tab opened after the install prints the uv version. You can also run source ~/.zshrc on Mac or source ~/.bashrc on WSL.](../../images/stage6/uv_python/05_new_tab.png)

Press `n` and do the exercise.
