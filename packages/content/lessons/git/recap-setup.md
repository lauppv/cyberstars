```message
Lukas: New repository, same habits. Set it up the way you like it before you start.
Oliver: And when you're ready, I'd love a review of my leaderboard-v2 branch. Open it in a folder of its own, so your main stays put.
```

This part was about making Git yours. In short:

- settings at three levels: system, `--global` for you, and local for one repository;
- aliases, short names for the commands you type all day;
- hooks, scripts that check your work, kept in the repository and turned on with
  `core.hooksPath`;
- worktrees, to have two branches open at once, in two folders.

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
