```message
Diego: I pushed my profile-page branch to the server. Can you add a line to profile.html on it? Something like <p>Your progress, your badges.</p> under the title. Push it to the same branch, I'll pull it.
```

A clone gets every branch of the server, but only as **remote-tracking branches**, like
`origin/profile-page`: a photo of the server's branch. You can look at a photo, but you
can't commit on it. `git branch -a` lists all branches, yours and the photos (`-a` is
for "all"):

```bash
git branch -a
```

```text
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
  remotes/origin/profile-page
```

The ones that start with `remotes/` are the photos. `origin/HEAD -> origin/main` only
says which branch is the server's main one. You can ignore it.

To work on the server's branch, switch to it by its plain name, without `origin/`. Git
sees there is no `profile-page` of your own yet, but there is an
`origin/profile-page`, so it makes one for you that **tracks** it:

```bash
git switch profile-page
```

```text
Switched to a new branch 'profile-page'
branch 'profile-page' set up to track 'origin/profile-page'.
```

"Tracks" means the two are paired, like a buddy: `git status` compares them, and plain
`git pull` and `git push` on this branch go to `origin/profile-page`, without naming it.

`git branch -vv` lists each branch with the one it tracks, and how far ahead or behind
it is.

---

## Mission: Help Diego

Add the line `<p>Your progress, your badges.</p>` to `profile.html` on Diego's branch
`profile-page`, commit it, and push it to that branch on the server.

**Expected result**

The server's `profile-page` ends with your commit on top of Diego's, and your local
`profile-page` tracks `origin/profile-page`.
