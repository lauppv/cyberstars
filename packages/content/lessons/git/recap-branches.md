```message
Camille: My dark style is done, it's dark.css. Can you do the whole thing? Its own branch, dark-mode, a commit "Add dark mode", then into main.
Diego: And my toggle branch has the button that switches it on. Three commits, but it's one feature: bring it into main as a single commit, "Add the dark mode toggle". Careful, Maya changed the line right above my button this morning. We want both.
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

## Mission: Dark Mode

1. Commit `dark.css` with the message `Add dark mode`, on a new branch `dark-mode`.
2. Bring it into `main`.
3. Bring Diego's `toggle` into `main` as one commit, `Add the dark mode toggle`, keeping
   both Maya's line and Diego's button.
4. Delete `dark-mode` and `toggle`.
5. Put an annotated tag `v1.1` on `main`, with any message.

**Expected result**

`main` has the commit `Add dark mode`, then `Add the dark mode toggle` as a single commit
with the tag `v1.1`; the page says `for free` and has the button, and only `main` is
left.
