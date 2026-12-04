## Hint 1

Two jobs: (1) install Homebrew with the one command from brew.sh, (2) install the tools with `brew install`. After step 1, `brew --version` must work in a **new** terminal tab. If it does not, it is a PATH problem, not an install problem.

## Hint 2

On an Apple chip Mac, Homebrew is in `/opt/homebrew/bin`. Your shell does not look there until you add this line to `~/.zprofile`:

```bash
eval "$(/opt/homebrew/bin/brew shellenv)"
```

Check with `cat ~/.zprofile`. Then open a new tab.

## Hint 3

Full sequence once the installer finished:

```bash
echo >> ~/.zprofile
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
brew install tree jq
```

Intel Mac? Skip the first three lines, `brew` is already on your PATH.
