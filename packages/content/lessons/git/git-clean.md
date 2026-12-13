```message
Lukas: Your folder is full of leftovers: a build folder, a log, a tmp file. git status is unreadable. Clear out everything Git doesn't track, but keep your footer change in style.css!
```

`git restore` brings back files that Git tracks. Files Git has never tracked are a
different kind of mess: things your programs leave behind, like build output, logs and
test files. **git clean** deletes them.

It deletes for good, with no way back, not even with Git. That is why it refuses to run
without a flag. First, look with `-n`, a "dry run": it only lists what it would delete,
like a rehearsal before the real show.

```bash
git clean -n
```

```text
Would remove debug.log
Would remove tmp.txt
```

Folders Git doesn't track need `-d` too. When the list looks right, `-f` ("force")
really deletes:

```bash
git clean -nd
git clean -fd
```

| Flag | Does                                                    |
| ---- | ------------------------------------------------------- |
| `-n` | lists only, deletes nothing                             |
| `-f` | deletes                                                 |
| `-d` | takes untracked folders too                             |
| `-x` | takes the files Git is told to ignore too (next lesson) |

`git clean` never touches tracked files, so your changes to them stay. Always run it
with `-n` first.

---

## Mission: Clear the Leftovers

Delete every untracked file and folder, and keep your change to `style.css`.

**Expected result**

`build/`, `debug.log` and `tmp.txt` are gone, and `style.css` still has your footer
style, not committed.
