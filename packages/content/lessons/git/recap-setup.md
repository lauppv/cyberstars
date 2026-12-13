```message
Lukas: New repository, same habits. Set it up the way you like it before you start.
Oliver: And when you're ready, I'd love a review of my leaderboard-v2 branch. Open it in a folder of its own, so your main stays put.
```

Your setup, in one place:

- settings at three levels: system, `--global` for you, local for one repository;
- aliases for the commands you type all day;
- hooks, kept in the repository and turned on with `core.hooksPath`;
- worktrees, to have two branches open at once.

---

## Mission: Ready to Work

1. Turn on the team's hooks, in `hooks/`, for this repository.
2. Make a global alias `unstage` for `restore --staged`, and use it to take `secrets.txt`
   out of the next commit.
3. Open Oliver's branch `leaderboard-v2` in a worktree at `~/review`, staying on `main`
   here.

**Expected result**

The hooks are on, `git unstage` exists and took `secrets.txt` out of the next commit (the
file is still there), and `~/review` is a worktree on `leaderboard-v2`.
