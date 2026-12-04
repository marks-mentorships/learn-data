## Hint 1

Two halves: (1) put your **public** key on GitHub, (2) test with `ssh -T`. If the test says `Permission denied (publickey)`, half 1 did not work.

## Hint 2

Copy the key to your clipboard: Mac `pbcopy < ~/.ssh/id_ed25519.pub`, WSL `clip.exe < ~/.ssh/id_ed25519.pub`. Then go to github.com/settings/keys, click **New SSH key**, paste, and save.

## Hint 3

After saving the key on GitHub:

```bash
ssh -T git@github.com
```

Type `yes` at the fingerprint question. Look for `successfully authenticated`. The exit code 1 is expected.

If it works in your tab but `v` fails, your key has a passphrase that the checker cannot type. Mac: `ssh-add --apple-use-keychain ~/.ssh/id_ed25519`.
