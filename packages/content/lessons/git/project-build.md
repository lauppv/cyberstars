```message
Oliver: I saw your streak.js, nice! Before you push: one commit for the counter, then one for the home page, please. Reviews are much easier that way.
```

You wrote the feature: a new file, `streak.js`, that counts the days, and two new lines
in `index.html` that show the number and load the script. Now save it as commits.

A feature is usually several commits, each one a step that makes sense on its own:

- each commit does one thing, and its message says what;
- each commit leaves the project working.

That way a reviewer can read the feature step by step, like the chapters of a story.
And if one step has a problem, it can be reverted alone.

Look before each commit, the way you learned at the very start: `git status` for what
changed, `git diff` for how, and `git diff --staged` for what goes in.

---

## Mission: Commit by Commit

On `streak`, commit your work as Oliver asked: the counter first, then the home page, each commit with one file and a message that says what it does.

**Expected result**

`streak` is two commits ahead of `main`, the counter first, each with one file, and `git status` says the working tree is clean.
