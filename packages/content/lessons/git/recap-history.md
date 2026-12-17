```message
Maya: I need three answers for my monthly report, and you're the history expert now.
Maya: Who made our files dark, and when? What did file3 say right before Oliver's last fix? And which files changed in the last five commits?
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

Answer Maya's three questions from the history, one by one.

**Expected result**

Three answers on the screen: the commit that brought the dark with its author and date, the old `file3`, and a list of file names.
