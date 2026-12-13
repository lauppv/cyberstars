```message
Diego: I pushed my profile-page branch to the server. Can you add a line to profile.html on it? Something like <p>Your progress, your badges.</p> under the title. Push it to the same branch, I'll pull it.
```

A clone gets every branch of the server, but only as **remote-tracking branches**:
`origin/profile-page`, a picture of the server's branch that you can't commit on.

```bash
git branch -a
```

```text
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
  remotes/origin/profile-page
```

To work on it, switch to it by its plain name. Git sees there is no local
`profile-page` but there is an `origin/profile-page`, and makes one for you that
**tracks** it:

```bash
git switch profile-page
```

```text
Switched to a new branch 'profile-page'
branch 'profile-page' set up to track 'origin/profile-page'.
```

"Tracks" means the two are paired: `git status` compares them, and plain `git pull` and
`git push` on this branch go to `origin/profile-page`, without naming it.

`git branch -vv` lists each branch with the one it tracks, and how far ahead or behind
it is.

---

## Mission: Help Diego

Add the line `<p>Your progress, your badges.</p>` to `profile.html` on Diego's branch
`profile-page`, commit it, and push it to that branch on the server.

**Expected result**

The server's `profile-page` ends with your commit on top of Diego's, and your local
`profile-page` tracks `origin/profile-page`.
