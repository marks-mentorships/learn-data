## Hint 1

Two steps: install `gh`, then log in. Check each with a command: `gh --version`, then `gh auth status`.

## Hint 2

Mac installs with Homebrew (`brew install gh`). WSL installs with `sudo apt install gh`, but Ubuntu's version can be too old. If so, use the official apt repo steps from the lesson. Then run `gh auth login` and choose the web browser option.

## Hint 3

```bash
gh auth login
```

Choose: `GitHub.com`, `SSH`, `Login with a web browser`. Copy the one-time code, then finish in the browser. Check with:

```bash
gh auth status
```
