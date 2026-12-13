```message
Maya: You've learned the whole toolbox, so here's your first real feature: a streak counter on the home page, how many days in a row a student has learned.
Maya: I pushed the plan to docs/streak.md this morning. Start from the newest main, on a branch of your own, streak. Over the next lessons you'll build it, catch up with the team and ship it.
```

Each project in this part is one piece of work, from the first command to the end,
the way the team really works. Within a project, each lesson starts where the one
before ended. This first one is a feature, from an empty branch to the release.

Every new piece of work starts the same way:

1. get the newest `main` from the server, so you build on what the team has today;
2. make a branch for the work, named after it.

```bash
git switch main
git pull
git switch -c search
```

Starting from an old `main` means more to catch up with later, and more conflicts.
Starting on `main` itself means your half-done work gets in everyone's way.

If you are not sure where you are, `git status` and `git log --oneline -3` tell you:
the branch, and how far it is from `origin/main`.

---

## Mission: A New Feature

Bring Maya's plan into your `main`, then start a branch `streak` from it.

**Expected result**

You are on `streak`, on the same commit as the server's `main`, `Plan the streak
counter`.
