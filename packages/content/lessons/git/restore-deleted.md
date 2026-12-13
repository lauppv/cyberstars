```message
Maya: Diego deleted contact.html last week, but we still need it! Can you bring it back, exactly as Oliver wrote it, and commit it?
```

A file deleted in a commit is gone from the folder and from the commits after it, but
every older commit still has it. To bring it back, you need the last commit that had
it: the one **before** the deletion.

First find the deletion. `git log` with the file's path lists the commits that changed
it, the deletion first:

```bash
git log --oneline -- contact.html
```

```text
7d670a0 Remove the contact page
9c25c1a Add the contact page
```

`--diff-filter=D` lists only commits that deleted it, handy when the file changed many
times. Then take the file from the commit before, with `~1`, as you did with
`git restore --source`:

```bash
git restore --source=7d670a0~1 contact.html
```

It comes back in your folder, as a new file to `git add` and commit.

---

## Mission: Contact Page, Come Back

Bring `contact.html` back exactly as it was before it was deleted, and commit it.

**Expected result**

The newest commit adds `contact.html` back, the same as Oliver's version.
