## Hint 1

Two things must be true: the folder `~/tl-bin` must hold `learn-hello`, and `$HOME/tl-bin` must be in `$PATH` every time a new window opens. The second part means a line in your rc file (`~/.zshrc` on Mac, `~/.bashrc` on WSL).

## Hint 2

The line is `export PATH="$HOME/tl-bin:$PATH"`. Append it with `echo` and **single** quotes around it, so the `$` signs are written as they are. Use two arrows `>>`. Then `source` the file.

## Hint 3

From the course folder:

```bash
mkdir -p ~/tl-bin
cp playground/path_add/learn-hello ~/tl-bin/
echo 'export PATH="$HOME/tl-bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
learn-hello
```

On WSL use `.bashrc` instead of `.zshrc`.
