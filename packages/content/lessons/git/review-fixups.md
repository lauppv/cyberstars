```message
Oliver: I reviewed your quiz branch. Two things:
Oliver: 1. The page's title says "Daliy Quiz". Fix it in Add the quiz page.
Oliver: 2. quiz.js still has a console.log line. Take it out in Add the quiz script.
Oliver: Keep the three commits, each fixed where it belongs, so the history reads well. Don't push yet: I'll tell you when.
```

A second project: a **review round**. You pushed your branch `quiz`, Oliver reviewed it
and asks for changes. Over three lessons you fix it, bring it up to date and merge it.

Each fix goes into the commit it belongs to, with `--fixup` and `--autosquash`, as you
learned. With two fixups, mind one thing: each new commit moves `HEAD`, so `HEAD~2` is
not the same commit before and after the first fixup. Name the commit by its id from
`git log --oneline`, or by its message, with `:/` and the start of its subject:

```bash
git commit -a --fixup=":/Add the quiz page"
```

Make both fixups, then one rebase folds them both in.

---

## Mission: Two Review Comments

Fix both of Oliver's comments inside the commits they belong to. Don't push.

**Expected result**

`quiz` has its three commits on top of `main`, in the same order; `Add the quiz page`
has `Daily Quiz`, and no commit has a `console.log` in `quiz.js`.
