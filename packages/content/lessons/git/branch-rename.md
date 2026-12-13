```message
Oliver: Your branch is called serch-page. With a typo, it'll haunt us forever in the history of the server. Rename it before you push it anywhere.
```

A branch's name is only a label on a commit, so renaming it changes nothing in the
history. **git branch -m** ("move") renames the branch you are on:

```bash
git branch -m new-name
```

Or any other branch, by giving the old name first:

```bash
git branch -m old-name new-name
```

Your commits stay where they were, and you stay on the branch under its new name.

A branch that is already on the server is another story: renaming it on your computer
doesn't rename it there. Pick good names before you share them: short, lowercase,
words joined by `-`, saying what the work is (`search-page`, `fix-footer-link`).

---

## Mission: Fix the Name

Rename your branch `serch-page` to `search-page`.

**Expected result**

You are on `search-page`, with your commit on it, and `serch-page` no longer exists.
