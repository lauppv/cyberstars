```message
Maya: You've learned the whole toolbox, so here's your first real feature: a streak counter on the home page, how many days in a row a student has learned.
Maya: I pushed the plan to docs/streak.md this morning. Start from the newest main, on a branch of your own, streak. Your about page can wait on its branch. Over the next lessons you'll build the streak, catch up with the team and ship it.
```

Welcome to the last part. Each project here is one real piece of work, from the first
command to the end, the way the team really works. Inside a project, each lesson starts
where the one before it ended. This first project is a feature, from an empty branch to
the release.

Every new piece of work starts the same way:

1. get the newest `main` from the server, so you build on what the team has today;
2. make a branch for the work, named after it.

```bash
git switch main
git pull
git switch -c search
```

Why both steps? Starting from an old `main` means more to catch up with later, and more
conflicts. Starting on `main` itself means your half-done work gets in everyone's way.

Not sure where you are? `git status` and `git log --oneline -3` tell you: the branch
you are on, and how far it is from `origin/main`.

---

## Mission: A New Feature

Start a branch `streak` from the newest `main`, with Maya's plan in it. Your about page stays on its own branch.

**Expected result**

You are on `streak`, on the same commit as the server's `main`, `Plan the streak counter`, and `about-page` still has your commit.
