```message
Oliver: Your branch is called serch-page. With a typo, it'll haunt us forever in the history of the server. Rename it before you push it anywhere.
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
`serch`, with a typo. Run `git branch -m search`, then `git branch`:

```playground
typo
```

```text
  main
* search
```

Once a branch is shared with the team, renaming it is harder: your rename doesn't
change the team's copy. (You'll learn how branches are shared in the next part.) So pick
good names from the start: short, lowercase, words joined by `-`, saying what the work
is, like `search-page` or `fix-footer-link`.

---

## Mission: Fix the Name

Rename your branch `serch-page` to `search-page`.

**Expected result**

You are on `search-page`, with your commit on it, and `serch-page` no longer exists.
