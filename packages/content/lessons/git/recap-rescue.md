```message
Diego: I worked all weekend on the profile page, on a branch called weekend. This morning I deleted it by mistake. In your repo. Sorry!
Maya: Can you save it? Bring it back, put it on top of today's main and merge it in, no merge commit. You have the gold colours in style.css half done, don't lose those either.
```

The rescue toolbox:

| Command                      | Saves you when                               |
| ---------------------------- | -------------------------------------------- |
| `git stash`, `git stash pop` | you need a clean folder for a moment         |
| `git commit --amend`         | the last commit has a mistake                |
| `git rebase <branch>`        | your branch should start from a newer commit |
| `git cherry-pick <commit>`   | you want one commit, not the branch          |
| `git reflog`                 | a commit seems lost                          |
| `git blame <file>`           | you want to know where a line comes from     |
| `git bisect`                 | you need the commit that broke something     |

---

## Mission: The Lost Weekend

1. Put your gold colours aside.
2. Bring back Diego's branch `weekend`.
3. Move it on top of `main`.
4. Bring it into `main`, without a merge commit.
5. Bring your gold colours back.

**Expected result**

`main` ends with Diego's two commits on top of Sofia's, no merge commit, and your
gold colours are back in `style.css`, not committed.
