```message
Lukas: Your folder is full of leftovers: a build folder, a log, a tmp file. git status is unreadable. Clear out everything Git doesn't track, but keep your footer change in style.css!
```

`git restore` brings back files Git tracks. Files Git has never tracked are a different
kind of mess: build output, logs, test files. **git clean** deletes them.

It deletes for good, with no way back, so it won't run without a flag. Look first with
`-n` ("dry run"), which only lists what it would delete:

```bash
git clean -n
```

```text
Would remove debug.log
Would remove tmp.txt
```

Untracked **folders** need `-d` too. When the list is right, `-f` ("force") deletes:

```bash
git clean -nd
git clean -fd
```

| Flag | Does                               |
| ---- | ---------------------------------- |
| `-n` | lists only, deletes nothing        |
| `-f` | deletes                            |
| `-d` | takes untracked folders too        |
| `-x` | takes files `.gitignore` hides too |

`git clean` never touches tracked files: your changes to them stay. Always run it with
`-n` first.

---

## Mission: Clear the Leftovers

Delete every untracked file and folder, and keep your change to `style.css`.

**Expected result**

`build/`, `debug.log` and `tmp.txt` are gone, and `style.css` still has your footer
style, not committed.
