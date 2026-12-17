```message
Lukas: Your folder is full of leftovers: file4, file5 and folder1. git status is unreadable. Clear out everything Git doesn't track, but keep your change in file2!
```

`git restore` brings back files that Git tracks. Files Git has never tracked are a
different kind of mess: things your programs leave behind, like build output, logs and
test files. **git clean** deletes them.

It deletes for good, with no way back, not even with Git. That is why it refuses to run
without a flag. First, look with `-n`, a "dry run": it only lists what it would delete,
like a rehearsal before the real show. Try it in the playground: its practice
repository has two old files, `note4` and `note5`, and an `old` folder lying around, and
a change to `note1`:

```playground
leftovers
```

```bash
git clean -n
```

```text
Would remove note4
Would remove note5
```

Folders Git doesn't track need `-d` too. When the list looks right, `-f` ("force")
really deletes:

```bash
git clean -nd
git clean -fd
```

```text
Removing note4
Removing note5
Removing old/
```

After it, `git status` in the playground lists only `note1`: the change to a
tracked file stays.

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

Delete every untracked file and folder, and keep your change to `file2`.

**Expected result**

`file4`, `file5` and `folder1/` are gone, and `file2` still has your change, not
committed.
