```message
Oliver: Bad morning. My commit "Change the leaderboard format" dropped grace from the leaderboard, and it's already shared, so please undo it the safe way.
Maya: And look at your own folder before you do: you staged a secrets.txt by accident, and README.md has two typos.
```

Three mistakes, and each one needs a different tool. To choose the right one, ask
yourself every time: **where is the mistake?**

| Where it is                          | The tool                      |
| ------------------------------------ | ----------------------------- |
| in a file, not staged                | `git restore <file>`          |
| staged                               | `git restore --staged <file>` |
| in a commit others have              | `git revert <commit>`         |
| in your own last commits, not shared | `git reset`                   |

The order matters too: Git won't revert while your folder has changes in the way. So
clean up your own folder first. `git status` tells you where each file is.

`secrets.txt` holds a password: it must never get into a commit. Keep the file, but out
of Git.

---

## Mission: Three Mistakes

1. Take `secrets.txt` out of the next commit, and keep the file.
2. Undo your typos in `README.md`.
3. Undo Oliver's shared commit `Change the leaderboard format`.

**Expected result**

A new commit that undoes Oliver's, so the leaderboard has grace again; `secrets.txt`
still in your folder but never committed; `README.md` as in the last commit.
