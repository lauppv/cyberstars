```message
Lukas: Release day again! I pushed the release notes. Can you add your stats page to main, ship it, and tag the release v2.0? Annotated, any message. Tags don't go to the server on their own, push it too.
```

The team workflow so far:

| Command                       | What it does                                   |
| ----------------------------- | ---------------------------------------------- |
| `git clone <address>`         | your own copy of the server's repository       |
| `git remote -v`               | the servers your copy talks to                 |
| `git fetch`                   | downloads what's new, changes nothing of yours |
| `git pull`                    | fetch, then merge into your branch             |
| `git pull --rebase`           | fetch, then your commits on top                |
| `git push`                    | sends your commits                             |
| `git push -u origin <branch>` | sends a new branch and follows it              |

Tags are not pushed by `git push`. Send one by name:

```bash
git push origin v2.3
```

The rhythm of a day: pull, work, commit, pull again, push.

---

## Mission: Release Day

1. Bring in Lukas's release notes.
2. Commit your `stats.html` on `main`, with the message `Add the stats page`.
3. Send it to the server.
4. Put an annotated tag `v2.0` on that commit, and send the tag to the server too.

**Expected result**

The server's `main` ends with Lukas's commit and then yours, with no merge commit, and
the server has the tag `v2.0` on your commit.
