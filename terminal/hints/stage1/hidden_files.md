## Hint 1

`ls` hides every name that starts with a dot. Ask for everything with `ls -la`. Run it in `playground/hidden_files`.

## Hint 2

There is a hidden file `.hidden_note` and a hidden folder `.secrets`. Read the note with `cat .hidden_note`. Then `cd .secrets` and run `ls -la` again. The file you want is inside.

## Hint 3

From the course folder:

```bash
cd playground/hidden_files/.secrets
cat .password.txt
```

Then write only the word (the part after the colon) from the course folder:

```bash
cd ~/learn-data/terminal
echo "the-word-you-saw" > answers/hidden_files.txt
```
