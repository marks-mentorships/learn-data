## Hint 1

An alias line looks like `alias NAME='COMMAND'`, with no spaces around the `=`. It must go in your rc file: `~/.zshrc` on Mac, `~/.bashrc` on WSL (check with `echo $SHELL`).

## Hint 2

Add the line to the end of the file with `echo` and two arrows, then reload:

```bash
echo "alias tl='ls -la'" >> ~/.zshrc
source ~/.zshrc
```

On WSL use `.bashrc` in both commands.

## Hint 3

Run `grep tl ~/.zshrc` (Mac) or `grep tl ~/.bashrc` (WSL). You should see exactly `alias tl='ls -la'`. If the line is missing or wrong, open the file with `nano ~/.zshrc` or `nano ~/.bashrc`, fix it, save with Ctrl+O, Enter, and exit with Ctrl+X.
