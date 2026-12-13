```message
Lukas: I deleted dark-mode and old-test on the server, they were done. But I bet your git branch -r still lists them.
```

`git fetch` brings new commits and new branches, but it never removes anything. So a
branch deleted on the server stays in your list as an old photo, `origin/old-branch`,
forever:

```bash
git branch -r
```

```text
  origin/HEAD -> origin/main
  origin/dark-mode
  origin/main
  origin/old-test
  origin/profile-page
```

(`-r` lists only the remote-tracking branches, the photos.)

**--prune** throws away the photos of branches that are gone from the server. To prune
means to cut dead branches off a tree:

```bash
git fetch --prune
```

```text
From /home/student/server/cyberstars
 - [deleted]         (none)     -> origin/dark-mode
 - [deleted]         (none)     -> origin/old-test
```

It only touches the `origin/...` photos, never your own branches. Many people make it
the default, so every fetch cleans up:

```bash
git config --global fetch.prune true
```

---

## Mission: A True Picture

Make your remote-tracking branches match the server's branches.

**Expected result**

`git branch -r` lists only `origin/main` and `origin/profile-page` (and `origin/HEAD`).
