```message
Oliver: Bad morning. One of my commits cut a word out of file3, and it's already shared, so please undo it the safe way.
Maya: And look at your own folder before you do: something is staged that must never be committed, and you left typos somewhere.
```

Three mistakes, and each one needs a different tool. To choose the right one, ask
yourself every time: **where is the mistake?**

| Where it is                          | The tool                      |
| ------------------------------------ | ----------------------------- |
| in a file, not staged                | `git restore <file>`          |
| staged                               | `git restore --staged <file>` |
| in a commit others have              | `git revert <commit>`         |
| in your own last commits, not shared | `git reset`                   |

The order matters too: Git won't revert while your folder has changes in the way. So
clean up your own folder first. `git status` tells you where each file is.

`secrets.txt` holds a password: it must never get into a commit. Keep the file, but out
of Git.

---

## Mission: Three Mistakes

Find and fix all three problems, each the right way for where it is: Oliver's shared commit, the file staged by mistake (it stays on disk), and your typos.

**Expected result**

`file3` has its word back in a new commit and every old commit is still in the history; the file staged by mistake is still in your folder but never committed; your typos are gone.
