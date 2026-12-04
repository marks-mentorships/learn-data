## Hint 1

The check wants `uv --version` to work in a **fresh** terminal. Start by running exactly that in a new tab. If it prints a version, only `uv python install` is left.

## Hint 2

The installer is one `curl ... | sh` line from the official uv docs. After it finishes, uv lives in `~/.local/bin`. The installer edits your shell config so that folder is on your PATH, but only **new** terminals see it.

## Hint 3

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Open a new tab, then:

```bash
uv --version
uv python install
```

Still `command not found`? Run `source ~/.zshrc` on Mac, or `source ~/.bashrc` on WSL.
