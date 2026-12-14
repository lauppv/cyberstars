```message
Maya: Diego deleted contact.html last week, but we still need it! Can you bring it back, exactly as Oliver wrote it, and commit it?
```

A file deleted in a commit is gone from your folder and from the commits after it. But
every older commit still has it. To bring it back, you need the last commit that still
had it: the one just **before** the deletion.

Try each step in the playground. In its practice repository, Camille deleted the loops
lesson, `lessons/loops.md`, and Diego committed after her:

```playground
deleted
```

First, find the deletion. `git log` with the file's path lists the commits that changed
it, the deletion first:

```bash
git log --oneline -- lessons/loops.md
```

```text
cb97b02 Remove the loops lesson
017afad Add a lesson about loops
```

When the file changed many times, `--diff-filter=D` lists only the commits that
deleted it (`D` for deleted). Then take the file from the commit before the deletion,
with `~1`, as you did with `git restore --source`:

```bash
git restore --source=cb97b02~1 lessons/loops.md
```

Read it as: "bring back `lessons/loops.md` as it was one commit before `cb97b02`". The
file comes back into your folder as a new file, ready to `git add` and commit:
`git status --short` lists it as `?? lessons/loops.md`.

---

## Mission: Contact Page, Come Back

Bring `contact.html` back exactly as it was before it was deleted, and commit it.

**Expected result**

The newest commit adds `contact.html` back, the same as Oliver's version.
