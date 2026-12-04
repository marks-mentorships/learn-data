## Hint 1

Go into `lobby` and run `ls -la`. There is a hidden file named `.clue1`. Read it with `cat .clue1`.

## Hint 2

The clues lead in this order:

1. `lobby/.clue1` points at `../garden/greenhouse`, where `.clue2` is.
2. `.clue2` points two folders up, then into `basement`, where there is a hidden folder.

Run `ls -la` in every folder you enter.

## Hint 3

```bash
cd ~/learn-data/terminal/playground/find_the_secret/basement/.vault
cat secret.txt
```

Then write only the word you saw, from the course folder:

```bash
cd ~/learn-data/terminal
echo "the-word-you-saw" > answers/find_the_secret.txt
```
