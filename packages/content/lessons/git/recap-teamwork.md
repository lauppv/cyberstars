```message
Lukas: Release day again! I pushed the release notes. Your stats page is committed on your main, right? Ship it on top of my notes, no merge commit, and tag the release v2.0. Annotated, any message. Tags don't go to the server on their own, push it too.
Lukas: Then some cleaning: your stats-draft branch on the server isn't needed any more, its work is in the stats page. And I deleted old-test on the server; your list of branches should forget it.
```

You can now work with a team through a server. Here is the whole workflow so far:

| Command                             | What it does                                   |
| ----------------------------------- | ---------------------------------------------- |
| `git clone <address>`               | your own copy of the server's repository       |
| `git remote -v`                     | the servers your copy talks to                 |
| `git fetch`                         | downloads what's new, changes nothing of yours |
| `git pull`                          | fetch, then merge into your branch             |
| `git pull --rebase`                 | fetch, then your commits on top                |
| `git push`                          | sends your commits                             |
| `git push -u origin <branch>`       | sends a new branch and follows it              |
| `git push origin --delete <branch>` | deletes a branch on the server                 |
| `git fetch --prune`                 | forgets branches the server deleted            |

One new thing for today's task: tags. `git push` sends branches only, never tags. To
send a tag, push it by its name:

```bash
git push origin v2.3
```

The rhythm of a working day: pull, work, commit, pull again, push.

---

## Mission: Release Day

1. Bring in Lukas's release notes, with your commit `Add the stats page` on top of
   them and no merge commit, and send it to the server.
2. Put an annotated tag `v2.0` on that commit, and send the tag to the server too.
3. Delete `stats-draft`, on the server and on your computer.
4. Make your remote-tracking branches match the server's.

**Expected result**

The server's `main` ends with Lukas's commit and then yours, with no merge commit, and
the server has the tag `v2.0` on your commit. `stats-draft` is gone everywhere, and
`git branch -r` lists only `origin/main` (and `origin/HEAD`).
