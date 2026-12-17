```message
Camille: My file4 is done. Can you do the whole thing? Its own branch, add-file4, a commit "Add file4", then into main.
Diego: And my branch edit-file1 has file5 and a new line in file1. Three commits, but it's one piece of work: bring it into main as a single commit, "Add file5 and change file1". Careful, Maya changed file1 on main this morning. We want both of us in it: "one, by Maya and Diego".
Lukas: And once it's all in, clean up the branches and tag main as v1.1.
```

You now know how a team works with branches. Here is the whole workflow in one table:

| Command                           | What it does                            |
| --------------------------------- | --------------------------------------- |
| `git branch <name>`               | makes a branch where you are            |
| `git switch <name>`               | moves you to a branch                   |
| `git switch -c <name>`            | both at once                            |
| `git merge <name>`                | brings a branch into the one you are on |
| `git merge --abort`               | backs out of a merge                    |
| `git merge --squash <name>`       | stages a branch's work as one change    |
| `git branch -d <name>`            | deletes a merged branch                 |
| `git log --graph --oneline --all` | draws every branch                      |
| `git tag -a <name> -m "..."`      | names a release                         |

The rhythm: a branch for each piece of work, commits on it, a merge when it's done, and
then delete the branch.

---

## Mission: Two Branches In

1. Commit `file4` with the message `Add file4`, on a new branch `add-file4`.
2. Bring it into `main`.
3. Bring Diego's `edit-file1` into `main` as one commit, `Add file5 and change file1`,
   with `file1` saying `one, by Maya and Diego`.
4. Delete `add-file4` and `edit-file1`.
5. Put an annotated tag `v1.1` on `main`, with any message.

**Expected result**

`main` has the commit `Add file4`, then `Add file5 and change file1` as a single commit
with the tag `v1.1`; `file1` says `one, by Maya and Diego`, and only `main` is left.
