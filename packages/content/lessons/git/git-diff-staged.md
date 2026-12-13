```message
Diego: I staged a link to the about page in index.html. Can you check it and commit it? Leave the style alone, Camille is still on it.
```

`git diff` shows what changed but is not staged. Once a change is staged, it leaves
`git diff`. To see what the next commit will hold, ask for the staged changes:

```bash
git diff --staged
```

`--cached` means the same as `--staged`. Both compare the staging area with the last
commit, so you see exactly what `git commit` is going to save.

| Command             | Shows                                     |
| ------------------- | ----------------------------------------- |
| `git diff`          | changes in the folder, not staged         |
| `git diff --staged` | changes staged, ready for the next commit |

Looking before you commit takes a second and catches a lot: a line you forgot to
remove, a test you did not mean to keep, a file staged by mistake.

### Commit only what is staged

`git commit -m` takes only the staging area, so a change you did not stage stays in
the folder, out of the commit. (`git commit -a` would stage every changed file
first. That is the one to avoid here.)

---

## Mission: Check, Then Commit

Look at what Diego staged, then commit it, and only it. Camille's work in
`style.css` must stay out of the commit and stay in the folder.

**Expected result**

A new commit by You changes only `index.html`, and `style.css` still has Camille's
changes, not committed.
