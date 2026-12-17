Some files don't show up in a plain `ls`: settings files often have a name that starts
with a dot, and those are **hidden**. And when something goes wrong, the first question
is which file changed last.

Most commands take **options**: a `-` and a letter that changes what the command does.

`-a` (all) also lists the hidden names:

Type `ls` first in the practice folder below, then `ls -a`, and compare:

```playground
all
```

```bash
ls -a
```

```text
.
..
.settings
notes.txt
photos
```

`ls` alone showed two names; `ls -a` shows three more. `.settings` is a hidden file. `.`
is the folder itself and `..` the one above it; every folder has both.

`-l` (long) gives one line per name, with more facts:

```playground
long
```

```bash
ls -l
```

```text
total 4
-rw-r--r-- 1 student student 20 Nov 12  2025 notes.txt
drwxr-xr-x 2 student student 60 Nov 14  2025 photos
```

The first letter says what it is: `d` for a folder, `-` for a file. Then come the
permissions, the owner, the size in bytes, and the date of the last change. For a
change in the last six months `ls` writes the time; for an older one, like these, it
writes the year.

`-t` (time) sorts by that date, newest first. `-r` (reverse) turns any order around.
`-h` (human) writes sizes as `4.0K` or `2.3M` instead of bytes, next to `-l`. Try
`ls -lt` here: `photos` comes first now, because it changed last.

Options can be written apart or together: `ls -l -a` and `ls -la` are the same.

---

## Mission: What They Hide

The admins hide the files they don't want seen by starting the name with a dot. One of
those is in `ops`: find its name.

Then find which file in the logs folder was written last.

**Expected result**

The name of the hidden file in `ops` is on the screen, and the logs are listed with the
one written last first.
