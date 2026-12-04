## Hint 1

The line to save is `export NAME="value"`, with no spaces around `=`. It goes in your rc file: `~/.zshrc` on Mac, `~/.bashrc` on WSL. Check with `echo $SHELL`.

## Hint 2

Append it with two arrows, then reload:

```bash
echo 'export LEARN_TERMINAL_NAME="Sam"' >> ~/.zshrc
source ~/.zshrc
echo $LEARN_TERMINAL_NAME
```

On WSL use `.bashrc` in both commands. Put your own name instead of `Sam`.

## Hint 3

Run `grep LEARN ~/.zshrc` (Mac) or `grep LEARN ~/.bashrc` (WSL) and look at the line. It must start with the word `export`. If it does not, open the file with `nano`, fix it, save (Ctrl+O, Enter) and exit (Ctrl+X). Then `source` the file.
