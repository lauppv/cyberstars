```message
Oliver: The leaderboard comes from the database now, so leaderboard.txt is dead. Please delete it from the repository, in a commit of its own.
```

Deleting a file that Git tracks is a change like any other: it has to go into a commit.
If it doesn't, the file is gone from your folder but still in the project for everyone
else. **git rm** deletes the file and stages the deletion, in one step. "rm" is short
for remove.

```bash
git rm old-page.html
git commit -m "Remove the old page"
```

If you delete the file another way, with `rm` or in a file manager, `git status` shows
it as `deleted:`, but not staged. In the panel it is a `D` under Changed. You can still
stage the deletion, with `git rm old-page.html` or with `git add old-page.html`. Yes,
`add`, for a file that is gone: you are putting the change "this file was deleted" in
the box.

Is the file gone from the history too? No. It disappears from your folder and from the
commits that come after. The older commits still have it: `git show` on one of them
still finds it, and a later part shows how to bring it back. Git doesn't forget.

`git rm --cached` is something else: it stops tracking a file but keeps it in your
folder. It comes later in the course.

---

## Mission: Delete the Leaderboard

Delete `leaderboard.txt` from the repository in a commit that does only that.

**Expected result**

The newest commit deletes `leaderboard.txt` and changes nothing else, and the file is
gone from the folder.
