```message
Diego: I staged a link to the about page in index.html. Can you check it and commit it? Leave the style alone, Camille is still on it.
```

In the last lesson you saw that once a change is staged, it leaves `git diff`. So how
do you check what is in the box before you close it? You ask for the staged changes:

```bash
git diff --staged
```

It shows the changes the same way `git diff` does, with the same `-` and `+` lines, but
only for what is staged: exactly what the next `git commit` will save. `--cached` means
the same as `--staged`. ("Cache" is another old name for the staging area. Git has had
a few.)

| Command             | Shows                                     |
| ------------------- | ----------------------------------------- |
| `git diff`          | changes in the folder, not staged         |
| `git diff --staged` | changes staged, ready for the next commit |

Looking before you commit takes a few seconds and catches a lot: a line you forgot to
remove, a test you didn't mean to keep, a file that went in by mistake.

### Only what is staged

`git commit -m` takes only what is staged. A change you didn't stage stays in your
folder, out of the commit. That is exactly what you need here: Diego's link goes in,
Camille's style stays out. (There is also `git commit -a`, which first stages every
changed file. It would take Camille's work too, so don't use it here. You'll meet it in
the next lesson.)

---

## Mission: Check, Then Commit

Look at what Diego staged, then commit it, and only it. Camille's work in
`style.css` must stay out of the commit and stay in the folder.

**Expected result**

A new commit by You changes only `index.html`, and `style.css` still has Camille's
changes, not committed.
