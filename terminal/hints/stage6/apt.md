## Hint 1

There are two commands, in this order: one **updates the list** of packages, one **installs**. Both need `sudo` in front.

## Hint 2

The commands start with `sudo apt update` and `sudo apt install`. After `install`, put the names of the tools you want, separated by a space: `tree` and `jq`.

## Hint 3

```bash
sudo apt update
sudo apt install -y tree jq
```

Then run `tree --version` and `jq --version` to see that both work.
