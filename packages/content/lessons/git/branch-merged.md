```message
Lukas: git branch shows six branches in your repo. Some were merged into main long ago. Can you clean up those, and only those? I don't want to lose anything. You're still on edit-file2 from this morning, by the way.
```

After a while, a repository collects branches. Some are merged and only clutter the
list. Others still hold work nobody wants to lose. Instead of trying `-d` on each one,
you can ask Git which is which:

| Command                  | Lists the branches                             |
| ------------------------ | ---------------------------------------------- |
| `git branch --merged`    | whose commits are all in the branch you are on |
| `git branch --no-merged` | that still have commits it doesn't             |

Try both in the playground. Its practice repository has four branches:

```playground
branches
```

```bash
git branch --no-merged
```

```text
  try-red
```

Only Camille's `try-red` still holds work `main` lacks. `git branch --merged` lists
`main` itself, `add-note4` and `edit-note2`.

A branch in the `--merged` list is safe to delete with `-d`: all its work is in `main`.
That is exactly what `-d` checks before it deletes.

`git branch -v` shows each branch with its newest commit too, handy when you forgot what
a branch was for.

---

## Mission: Clean Up

Delete every branch already merged into `main`, keep every branch that isn't, and end on `main`.

**Expected result**

`git branch` lists only `main` and the branches whose work isn't in `main` yet, and you are on `main`.
