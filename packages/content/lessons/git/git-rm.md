```message
Oliver: The leaderboard comes from the database now, so leaderboard.txt is dead. Please delete it from the repository, in a commit of its own.
```

Deleting a file that Git tracks is a change like any other: it has to go into a commit.
If it doesn't, the file is gone from your folder but still in the project for everyone
else. **git rm** deletes the file and stages the deletion, in one step. "rm" is short
for remove.

Try it in the playground, on the practice repository, with its `scores.txt`:

```playground
practice
```

```bash
git rm scores.txt
git status
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	deleted:    scores.txt
```

`git rm` first answers `rm 'scores.txt'`: the file is gone from the folder. Then
`git status` shows the deletion staged, ready for a commit like
`git commit -m "Remove the scores"`. In the playground's panel it is a `D` under
Staged.

If you delete the file another way, with `rm` or in a file manager, `git status` shows
it as `deleted:`, but not staged. In the panel it is a `D` under Changed. You can still
stage the deletion, with `git rm scores.txt` or with `git add scores.txt`. Yes,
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
