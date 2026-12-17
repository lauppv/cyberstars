```message
Lukas: New repository, same habits: turn on the team's hooks, they're in hooks/. And make yourself the unstage alias everyone has, git unstage, for restore --staged. You staged secrets.txt by mistake: try it on that.
Oliver: And when you're ready, I'd love a review of my leaderboard-v2 branch. Open it in a folder of its own, ~/review, so your main stays put.
```

This part was about making Git yours. In short:

- settings at three levels: system, `--global` for you, and local for one repository;
- aliases, short names for the commands you type all day;
- hooks, scripts that check your work, kept in the repository and turned on with
  `core.hooksPath`;
- worktrees, to have two branches open at once, in two folders.

---

## Mission: Ready to Work

Set the repository up as Lukas asked, and open Oliver's branch for review as he asked.

**Expected result**

The hooks are on, `git unstage` exists and took `secrets.txt` out of the next commit (the file is still there), and `~/review` is a worktree on `leaderboard-v2`, while you are still on `main` here.
