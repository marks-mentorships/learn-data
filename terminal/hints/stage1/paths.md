## Hint 1

Use `pwd` often. It prints your absolute path, which tells you where you stand. A relative path is directions *from that spot*. `..` means "one folder up". `cat` prints a file.

## Hint 2

The three words are in three notes:

- `camp/fire/note1.txt`
- `river/bridge/note2.txt`
- `cabin/note3.txt`

All three are inside `playground/paths/`. The first note tells you the way to the second, and the second tells you the way to the third. Change into the folder of the note you just read before you follow its directions.

## Hint 3

From the course folder, these work:

```bash
cd playground/paths
cat camp/fire/note1.txt
cat river/bridge/note2.txt
cat cabin/note3.txt
```

The code is the three words joined by dashes, in order. Write it from the course folder:

```bash
cd ~/learn-data/terminal
echo "word1-word2-word3" > answers/paths.txt
```

Replace `word1-word2-word3` with the real words. (For note 3, the absolute path is whatever `pwd` printed in `river/bridge`, but ending in `cabin/note3.txt`. Use `pwd` in `river/bridge`, replace `river/bridge` with `cabin`, add `/note3.txt`.)
