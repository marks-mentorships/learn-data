## Hint 1

The pattern for `cp` and `mv` is always the same: command, then the thing you have, then where it should go. `cp` leaves the original in place. `mv` does not. Renaming is just a move to a new name.

## Hint 2

- Copy a file: `cp report_draft.txt report_backup.txt`
- Move into a folder: `mv todo.txt archive/`
- Rename: `mv teh_notes.txt the_notes.txt`
- Copy a folder: `cp -r photos photos_backup`
- Delete: `rm junk1.tmp junk2.tmp`

## Hint 3

From inside `playground/cp_mv_rm`, all five commands:

```bash
cp report_draft.txt report_backup.txt
mv todo.txt archive/
mv teh_notes.txt the_notes.txt
cp -r photos photos_backup
rm junk1.tmp junk2.tmp
```
