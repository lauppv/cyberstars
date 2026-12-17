```message
Sofia: My typo fix was a few commits ago, I don't remember how many. Can you open it without copying its id? I'd like to see who made it and what it changed.
```

You met `HEAD~1` in the `git show` lesson: the commit one before where you are. The
number can be as big as you like:

| Name     | The commit                 |
| -------- | -------------------------- |
| `HEAD`   | the one you are on         |
| `HEAD~1` | one before                 |
| `HEAD~3` | three before               |
| `main~2` | two before `main`'s newest |

The last line shows that it works with a branch's name too: `main~2` is two commits
before the newest commit of `main`.

There is a second way to step back, with `^`: `HEAD^` is the same as `HEAD~1`, and
`HEAD^^` the same as `HEAD~2`. The two only differ on a commit with two parents, which
you'll meet with branches. For now, `~` with a number is the clearest.

Try them in the playground, on the practice repository. `git log --oneline -1 HEAD~3`
shows the one commit three before HEAD:

```playground
history
```

```text
241de17 Add lists/list1
```

Every command that takes a commit also takes these names: `git show HEAD~2`,
`git log HEAD~5`, `git diff HEAD~3 HEAD`.

---

## Mission: Count Back

Open Sofia's typo fix by its place counted from the newest commit, not by its id, so that you see its author and what it changed.

**Expected result**

`git show` opens Sofia's typo fix, with its author.
