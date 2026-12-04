## Hint 1

Run `ls -l` and look at the first column for `script.sh`. The letter `x` means "may run". It is missing. The command `chmod` changes permissions.

## Hint 2

`chmod +x script.sh` adds the missing `x`. Then run the script with `./script.sh` (the `./` means "in this folder"). It prints a line with a code.

## Hint 3

From inside `playground/chmod_run_script`:

```bash
chmod 755 script.sh
./script.sh
```

Then from the course folder, write the code the script printed:

```bash
cd ../..
echo "the-code" > answers/chmod_run_script.txt
```
