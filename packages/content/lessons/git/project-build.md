```message
Oliver: I saw your streak.js, nice! Before you push: one commit for the counter, one for the home page, please. Reviews are much easier that way.
```

You wrote the feature: a new file, `streak.js`, that counts the days, and two new
lines in `index.html` that show the number and load the script. Now save it as
commits.

A feature is usually several commits, each one step that makes sense on its own:

- each commit does one thing, and its message says what;
- each commit leaves the project working.

That way a reviewer reads the feature step by step, and if one step has a problem it
can be reverted alone.

Look before each commit, the way you learned at the start: `git status` for what
changed, `git diff` for how, `git diff --staged` for what goes in.

---

## Mission: Commit by Commit

On `streak`, make two commits, in this order:

1. `streak.js`, with the message `Add the streak counter`;
2. the changes in `index.html`, with the message `Show the streak on the home page`.

**Expected result**

`streak` is two commits ahead of `main`, each with one file, and `git status` says the
working tree is clean.
