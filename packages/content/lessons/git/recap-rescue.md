```message
Diego: I worked all weekend on the profile page, on a branch called weekend. This morning I deleted it by mistake. In your repo. Sorry!
Maya: Can you save it? Bring it back, put it on top of today's main and merge it in, no merge commit. You have the gold colours in style.css half done, don't lose those either.
Diego: Oh, and the page's title says "Yuor profile". Fix it inside my Add the profile page, please, not in a commit of its own.
```

This part gave you the tools that save the day. Here they are:

| Command                                             | Saves you when                               |
| --------------------------------------------------- | -------------------------------------------- |
| `git stash`, `git stash pop`                        | you need a clean folder for a moment         |
| `git commit --amend`                                | the last commit has a mistake                |
| `git commit --fixup` + `git rebase -i --autosquash` | an older commit has a mistake                |
| `git rebase <branch>`                               | your branch should start from a newer commit |
| `git cherry-pick <commit>`                          | you want one commit, not the branch          |
| `git reflog`                                        | a commit seems lost                          |
| `git blame <file>`                                  | you want to know where a line comes from     |
| `git bisect`                                        | you need the commit that broke something     |

---

## Mission: The Lost Weekend

Do everything Diego and Maya asked, in an order that works, without losing anything.

**Expected result**

`main` ends with Diego's two commits on top of Sofia's, the first one with `Your profile`, no merge commit and no branch `weekend`; your gold colours are back in `style.css`, not committed.
