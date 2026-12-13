Some files don't show up in a plain `ls`: settings files often have a name that starts
with a dot, and those are **hidden**. And when something goes wrong, the first question
is which file changed last.

Most commands take **options**: a `-` and a letter that changes what the command does.

`-a` (all) also lists the hidden names:

```bash
ls -a
```

```text
.
..
.settings
notes.txt
```

`.` is the folder itself and `..` the one above it; every folder has both.

`-l` (long) gives one line per name, with more facts:

```bash
ls -l
```

```text
total 8
drwxr-xr-x 2 student student 4096 Nov 12 09:30 photos
-rw-r--r-- 1 student student  120 Nov 14 18:02 notes.txt
```

The first letter says what it is: `d` for a folder, `-` for a file. Then come the
permissions, the owner, the size in bytes, and the date and time of the last change.

`-t` (time) sorts by that time, newest first. `-r` (reverse) turns any order around.
`-h` (human) writes sizes as `4.0K` or `2.3M` instead of bytes, next to `-l`.

Options can be written apart or together: `ls -l -a` and `ls -la` are the same.

---

## Mission: What They Hide

The admins hide the files they don't want seen by starting the name with a dot. One of
those is in `ops`: find its name.

Then find which file in the logs folder was written last.

**Expected result**

The name of the hidden file in `ops` is on the screen, and the logs are listed with the
one written last first.
