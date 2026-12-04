## Hint 1

Run `echo $SHELL`. If it ends in `zsh`, your file is `~/.zshrc`. If it ends in `bash`, your file is `~/.bashrc`. Make the backup first, then add the line.

## Hint 2

The two commands are `cp` (backup) and `echo '...' >> file` (add a line to the end). Use `>>`, two arrows. One arrow erases the file.

## Hint 3

Mac (zsh):

```bash
touch ~/.zshrc
cp ~/.zshrc ~/.zshrc.bak
echo '# learn_terminal was here' >> ~/.zshrc
```

WSL (bash):

```bash
touch ~/.bashrc
cp ~/.bashrc ~/.bashrc.bak
echo '# learn_terminal was here' >> ~/.bashrc
```
