Anything you type twice, you can save in a file and run again. That is all a
**script** is: commands in a text file, run one after the other, as if you typed them.

A file `hello.sh` holding these two lines:

```bash
echo "Files here:"
ls
```

runs with **bash**, the program that reads your commands in this terminal too:

The practice folder below already holds that `hello.sh`; its file panel shows it. Run it:

```playground
hello
```

```bash
bash hello.sh
```

```text
Files here:
hello.sh
notes.txt
photos
```

The first line is the `echo`, the rest is what `ls` found, the script itself included.
Open `hello.sh` in the file panel, add a line `pwd` at the end, save, and run it again.

The script runs in the folder you start it from, not in the folder where it is saved.
So `bash ~/tools/hello.sh` run inside `photos` lists `photos`. That is what makes a
script useful: write it once, run it anywhere. This practice terminal stands in
`photos`, and the script is in `~/tools`:

```playground
anywhere
```

```bash
bash ~/tools/hello.sh
```

```text
Files here:
beach.jpg
mountains.jpg
```

The pictures of `photos`, where you stand, not the contents of `tools`.

The `.sh` ending is only a habit that tells people it is a shell script; bash doesn't
need it.

Lines starting with `#` are **comments**: bash skips them, and they tell the next
reader (often you, a month later) what the script is for.

### Writing a file here

The file panel beside the terminal opens a file in an editor: click its name, write,
and press Save (Ctrl+S). The panel opens files that exist already, so make an empty one
first with `touch`, then open it.

---

## Mission: The Look, Saved

On every new server you start the same way: a look at the logs folder, then the end of
the access log. Save that in a script.

Write `.cache-sync/tools/look.sh`: run in any folder, it lists that folder, then
prints the last three lines of the `access.log` there. Then run it with `bash` in
Halvenor's logs folder.

Your script will also be run in folders you haven't seen.

**Expected result**

In any folder with an `access.log`, the script prints the folder's list, then the last
three lines of that log. You ran it in Halvenor's logs folder.
