```message
Maya: It's Friday afternoon and the leaderboard lost a row. Diego's "Speed up the leaderboard" commit did it, and it's already on the server.
Maya: Before you fix it: your test edits in index.html must go, and the server's debug.log keeps showing up. Make Git ignore log files for good.
Lukas: Sorry, that's me: I committed server.log by mistake on Tuesday. Git should stop tracking it, but I need the file to stay on disk.
Maya: And your tmp folder of experiments can go too. Not the logs, though: Lukas reads them.
```

You now have a whole toolbox for undoing. Here it is:

| Command                                | Undoes                                  |
| -------------------------------------- | --------------------------------------- |
| `git restore <file>`                   | your changes to a file, not staged      |
| `git restore --staged <file>`          | a file in the staging area              |
| `git restore --source <commit> <file>` | a file, back to any commit              |
| `git rm --cached <file>`               | tracking, keeping the file              |
| `git clean -n` / `-fd`                 | lists / deletes files Git doesn't track |
| `git revert <commit>`                  | a shared commit, with a new commit      |
| `git reset --soft <commit>`            | your own commits, keeping their changes |
| `git reset --hard <commit>`            | your own commits and every change       |

And `.gitignore` keeps files out of sight. One question decides most of it: **does the
team have it already?** If yes, add a commit that fixes it. If it is only yours, you may
rewrite it.

---

## Mission: The Friday Bug

1. Throw away your changes to `index.html`.
2. Undo Diego's commit, without changing the history the team already has.
3. Make Git ignore every log file, stop tracking `server.log` while keeping the file,
   and commit that.
4. Delete the folder `tmp` and everything in it, keeping the log files on disk.

**Expected result**

The leaderboard has its three rows again in your newest commits, Git ignores
`debug.log` and `server.log`, which are both still on disk, `tmp` is gone, and
`git status` says the working tree is clean.
