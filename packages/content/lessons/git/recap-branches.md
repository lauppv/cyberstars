```message
Camille: My dark style is done, it's dark.css. Can you do the whole thing? Its own branch, dark-mode, a commit "Add dark mode", then into main.
Lukas: And once it's in, clean up the branch and tag main as v1.1.
```

The branch workflow in one table:

| Command                           | What it does                            |
| --------------------------------- | --------------------------------------- |
| `git branch <name>`               | makes a branch where you are            |
| `git switch <name>`               | moves you to a branch                   |
| `git switch -c <name>`            | both at once                            |
| `git merge <name>`                | brings a branch into the one you are on |
| `git merge --abort`               | backs out of a merge                    |
| `git branch -d <name>`            | deletes a merged branch                 |
| `git log --graph --oneline --all` | draws every branch                      |
| `git tag -a <name> -m "..."`      | names a release                         |

The rhythm: a branch for each piece of work, commits on it, a merge when it's done,
then delete the branch.

---

## Mission: Dark Mode

1. Commit `dark.css` with the message `Add dark mode`, on a new branch `dark-mode`.
2. Bring it into `main`.
3. Delete `dark-mode`.
4. Put an annotated tag `v1.1` on `main`, with any message.

**Expected result**

`main` has the commit `Add dark mode` with the tag `v1.1`, and `dark-mode` is gone.
