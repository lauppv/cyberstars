```message
Diego: I pushed my profile-page branch to the server. Can you add a line to profile.html on it? Something like <p>Your progress, your badges.</p> under the title. Push it to the same branch, I'll pull it.
```

A clone gets every branch of the server, but only as **remote-tracking branches**, like
`origin/search`: a photo of the server's branch. You can look at a photo, but you
can't commit on it. `git branch -a` lists all branches, yours and the photos (`-a` is
for "all"):

Try it in the playground. On its practice server, Sofia pushed a branch called
`search`, and the copy there was cloned after that:

```playground
server-branch
```

```bash
git branch -a
```

```text
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
  remotes/origin/search
```

The ones that start with `remotes/` are the photos. `origin/HEAD -> origin/main` only
says which branch is the server's main one. You can ignore it.

To work on the server's branch, switch to it by its plain name, without `origin/`. Git
sees there is no `search` of your own yet, but there is an
`origin/search`, so it makes one for you that **tracks** it:

```bash
git switch search
```

```text
Switched to a new branch 'search'
branch 'search' set up to track 'origin/search'.
```

"Tracks" means the two are paired, like a buddy: `git status` compares them, and plain
`git pull` and `git push` on this branch go to `origin/search`, without naming it.

`git branch -vv` lists each branch with the one it tracks, and how far ahead or behind
it is.

---

## Mission: Help Diego

Add the line `<p>Your progress, your badges.</p>` to `profile.html` on Diego's branch
`profile-page`, commit it, and push it to that branch on the server.

`profile.html` has one line, the title. `echo "..." >> profile.html` adds a line under
it: two `>` add at the end, where one `>` would replace the whole file.

**Expected result**

The server's `profile-page` ends with your commit on top of Diego's, and your local
`profile-page` tracks `origin/profile-page`.
