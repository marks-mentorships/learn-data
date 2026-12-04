## Hint 1

Always start by asking two questions: **where am I** (`pwd`) and **what is here** (`ls`). Then pick a folder that sounds right, `cd` into it, and ask the same two questions again. Repeat until you see `treasure.txt`.

## Hint 2

The file is not in `photos` or `music`. Look in `documents`, then keep going into the folder about school, and keep going while `ls` still shows folders. If you reach a dead end, `cd ..` goes back up one level.

## Hint 3

The full route, starting from the course folder:

```bash
cd playground/pwd_ls_cd/documents/school/science/project
cat treasure.txt
```

Then go back to the course folder (`cd ~/learn-data/terminal` if it is in your home folder) and write the word you saw:

```bash
echo "the-word-you-saw" > answers/pwd_ls_cd.txt
```
