```message
Maya: I need three answers for my monthly report, and you're the history expert now.
Maya: First, what Diego committed since 12 March. Second, every fix to the leaderboard file. Third, which files changed in the last five commits.
```

You can now ask the history almost any question. Here is which filter answers which
question:

- **who** with `--author`, **when** with `--since` and `--until`, **why** with
  `--grep`;
- **where** with a path after `--`, and `--follow` through a rename;
- **what** with `-S`, `git grep`, `git show <commit>:<file>` and `git diff`;
- **which commits** with names like `HEAD~3` and ranges like `A..B`.

Filters combine with each other, and every one of them works with `--oneline`.

---

## Mission: Maya's Report

Answer Maya's three questions, each with one command:

1. Diego's commits since 12 March 2026, one line each.
2. The commits that changed `leaderboard.txt` and whose message contains `Fix`, one
   line each.
3. The names of the files that changed between the commit five before the newest and
   the newest.

**Expected result**

Three answers on the screen: two lists of commits, one line each, and a list of file
names.
