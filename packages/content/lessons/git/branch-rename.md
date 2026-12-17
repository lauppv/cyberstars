```message
Oliver: Two of your branches have a typo in their name, and it'll haunt us forever on the server. Rename them before you push them anywhere.
```

A branch's name is only a label on a commit, so renaming it changes nothing in the
history. **git branch -m** renames the branch you are on. The `m` is for "move", like
moving a file to a new name:

```bash
git branch -m new-name
```

To rename another branch, give its old name first:

```bash
git branch -m old-name new-name
```

Your commits stay where they were, and you stay on the branch, under its new name.

Try it in the playground. In its practice repository you are on a branch called
`edit-ntoe1`, with a typo. Run `git branch -m edit-note1`, then `git branch`:

```playground
typo
```

```text
* edit-note1
  main
```

Once a branch is shared with the team, renaming it is harder: your rename doesn't
change the team's copy. (You'll learn how branches are shared in the next part.) So pick
good names from the start: short, lowercase, words joined by `-`, saying what the work
is, like `add-file4` or `fix-footer-link`.

---

## Mission: Fix the Names

Find your two branches with a typo in the name and rename them to what they should be.

**Expected result**

`git branch` lists `add-file4`, `fix-file3` and `main`, each branch with its commit, and no name with a typo is left.
