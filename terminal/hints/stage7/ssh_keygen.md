## Hint 1

You need one command: `ssh-keygen`. It makes two files in the hidden folder `~/.ssh`. The verifier looks for the **public** one, whose name ends in `.pub`.

## Hint 2

Tell it which type of key: `-t ed25519`. Add a label with `-C` and your email in quotes. When it asks where to save, press Enter to accept the default name, which is `id_ed25519`.

## Hint 3

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

Press Enter at the file question. Then a passphrase (or Enter twice for none). Check with:

```bash
ls ~/.ssh
```

You should see `id_ed25519` and `id_ed25519.pub`.
