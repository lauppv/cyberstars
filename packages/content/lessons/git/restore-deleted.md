```message
Maya: We used to have a file4, Oliver wrote it. Someone deleted it last week, and we still need it! Can you bring it back, exactly as it was, and commit it?
```

A file deleted in a commit is gone from your folder and from the commits after it. But
every older commit still has it. To bring it back, you need the last commit that still
had it: the one just **before** the deletion.

Try each step in the playground. In its practice repository, Camille deleted `note2`,
and Diego committed after her:

```playground
deleted
```

First, find the deletion. `git log` with the file's path lists the commits that changed
it, the deletion first:

```bash
git log --oneline -- note2
```

```text
42d087c Remove note2
2580377 Change note2
a9aeef2 Add note2
```

When the file changed many times, `--diff-filter=D` lists only the commits that
deleted it (`D` for deleted). Then take the file from the commit before the deletion,
with `~1`, as you did with `git restore --source`:

```bash
git restore --source=42d087c~1 note2
```

Read it as: "bring back `note2` as it was one commit before `42d087c`". The
file comes back into your folder as a new file, ready to `git add` and commit:
`git status --short` lists it as `?? note2`.

---

## Mission: file4, Come Back

Bring `file4` back exactly as it was before it was deleted, and commit it.

**Expected result**

The newest commit adds `file4` back, the same as Oliver's version.
