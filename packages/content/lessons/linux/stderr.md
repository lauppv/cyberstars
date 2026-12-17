A command has two ways to print: **standard output**, for its answer, and **standard
error**, for its complaints. Both reach the screen, so they look the same, but `>` only
catches the first:

Try it in the practice folder below:

```playground
errors
```

```bash
ls notes.txt ghost.txt > list.txt
```

```text
ls: cannot access 'ghost.txt': No such file or directory
```

`notes.txt` went into the file; the complaint still came to the screen. `cat list.txt`
prints only `notes.txt`.

Each way out has a number: `1` is the output, `2` the errors. `2>` sends the errors
somewhere:

| Written          | Does                                             |
| ---------------- | ------------------------------------------------ |
| `2> errors.txt`  | errors into a file                               |
| `2>> errors.txt` | errors added to a file                           |
| `2> /dev/null`   | errors thrown away                               |
| `> all.txt 2>&1` | output into a file, and errors to the same place |

`/dev/null` is a special file that swallows everything written to it. Try the table in
the practice folder: `ls notes.txt ghost.txt 2> /dev/null` prints only `notes.txt`, and
after `ls notes.txt ghost.txt > all.txt 2>&1`, `cat all.txt` shows both lines.

Throw errors away only when you know what they say. Saved, they are often a clue.

---

## Mission: The Locked Rooms

Run a search for every `.key` file in Halvenor's folders. Some folders are locked to
you, and `find` complains about each one. Keep the screen for the answer: the paths of
the keys only. Send the complaints into `~/.cache-sync/notes/locked.txt`: that is the
list of rooms to open later.

**Expected result**

The screen shows only the paths of the `.key` files `find` could reach, and
`.cache-sync/notes/locked.txt` holds the complaints about the locked folders.
