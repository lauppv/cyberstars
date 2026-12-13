```message
Sofia: My typo fix was a few commits ago, the fourth one before the newest I think. Can you open it without hunting for its id?
```

You met `HEAD~1`, the commit before the one you are on. The number counts back as far
as you like:

| Name     | The commit                 |
| -------- | -------------------------- |
| `HEAD`   | the one you are on         |
| `HEAD~1` | one before                 |
| `HEAD~3` | three before               |
| `main~2` | two before `main`'s newest |

`^` is another way to step back: `HEAD^` is `HEAD~1`, and `HEAD^^` is `HEAD~2`. On a
merge commit they differ (a merge has two parents and `^2` picks the second), which
you'll see with branches. For now, `~` with a number is the clearest.

Every command that takes a commit takes these names: `git show HEAD~2`,
`git log HEAD~5`, `git diff HEAD~3 HEAD`.

---

## Mission: Four Back

Open the commit four before the newest, by its place in the history, not its id, so
that you see its author and what it changed.

**Expected result**

`git show` opens Sofia's typo fix, with its author.
