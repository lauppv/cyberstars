```message
Oliver: Diego "sorted" the leaderboard by name, and now the scores are next to the wrong people. Camille committed after him, so we can't just drop the last commit. Can you bring the leaderboard back as it was before Diego's change?
```

`git restore` takes a file back to the last commit. But what if the file broke a few
commits ago? With `--source`, `git restore` takes it back to **any** commit you name:

```bash
git restore --source 4f1c2d9 menu.css
```

The file in your folder becomes the version from that commit. Nothing else changes:
not the other files, not the history. Then you look at it, stage it and commit it, like
any other change.

You can name the commit by its id, or by counting back from HEAD:

```bash
git restore --source HEAD~3 menu.css
```

To find the right commit, `git log` with the file's name lists only the commits that
changed that file:

```bash
git log --oneline menu.css
```

The good version is in the commit **before** the one that broke the file.

---

## Mission: The Old Leaderboard

Bring `leaderboard.txt` back to how it was before Diego's change, and commit it.
Camille's footer style must stay.

**Expected result**

Your new commit has the leaderboard as it was before Diego's commit, and `style.css`
still has Camille's footer.
