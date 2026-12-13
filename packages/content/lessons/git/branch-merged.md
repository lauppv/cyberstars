```message
Lukas: git branch shows six branches in your repo. Some were merged long ago. Can you clean up the ones that are merged, and only those? I don't want to lose anything.
```

After a while, a repository collects branches. Some are merged and only clutter the
list; others still hold work. `git branch` takes two filters to tell them apart:

| Command                  | Lists the branches                             |
| ------------------------ | ---------------------------------------------- |
| `git branch --merged`    | whose commits are all in the branch you are on |
| `git branch --no-merged` | that still have commits it doesn't             |

```bash
git branch --no-merged
```

```text
  profile
  search
```

A merged branch is safe to delete with `-d`: its work is in `main`. That is also what
`-d` checks before it deletes, and why it refuses a branch that isn't merged.

`git branch -v` shows each branch with its newest commit too, handy to remember what a
branch was for.

---

## Mission: Clean Up

On `main`, delete every branch already merged into `main`, and keep every branch that
isn't.

**Expected result**

`git branch` lists only `main` and the branches whose work isn't merged yet.
