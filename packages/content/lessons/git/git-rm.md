```message
Oliver: The leaderboard comes from the database now, so leaderboard.txt is dead. Please delete it from the repository, in a commit of its own.
```

Deleting a file you track is a change like any other: it has to be committed, or the
file stays in the repository. **git rm** deletes the file and stages the deletion in
one step:

```bash
git rm old-page.html
git commit -m "Remove the old page"
```

If you delete it another way (`rm`, a file manager), `git status` shows it as
`deleted:` but not staged. `git add old-page.html` (yes, `add`, for a file that is
gone) or `git rm old-page.html` stages the deletion then.

The file is gone from the folder and from the next commits, never from the history:
`git show` on an older commit still has it, and you could bring it back, as a later
part shows.

`git rm --cached` is a different tool: it stops tracking a file but keeps it in the
folder. It comes later too.

---

## Mission: Delete the Leaderboard

Delete `leaderboard.txt` from the repository in a commit that does only that.

**Expected result**

The newest commit deletes `leaderboard.txt` and changes nothing else, and the file is
gone from the folder.
