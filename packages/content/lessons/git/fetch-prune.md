```message
Lukas: Diego's dark mode is merged into main, so I deleted dark-mode on the server, and old-test too, it was done. But I bet your computer still lists them, and you even have your own dark-mode from when you tried it.
```

`git fetch` brings new commits and new branches, but it never removes anything. So a
branch deleted on the server stays in your list as an old photo, `origin/old-branch`,
forever:

Try it in the playground. On its practice server, the branches `old-menu` and
`try-red` were deleted after its copy was cloned:

```playground
deleted-on-server
```

```bash
git branch -r
```

```text
  origin/HEAD -> origin/main
  origin/main
  origin/old-menu
  origin/try-red
```

(`-r` lists only the remote-tracking branches, the photos.)

**--prune** throws away the photos of branches that are gone from the server. To prune
means to cut dead branches off a tree:

```bash
git fetch --prune
```

```text
From /home/student/server/practice
 - [deleted]         (none)     -> origin/old-menu
 - [deleted]         (none)     -> origin/try-red
```

It only touches the `origin/...` photos, never your own branches. Many people make it
the default, so every fetch cleans up:

```bash
git config --global fetch.prune true
```

---

## Mission: A True Picture

Make your list of the server's branches true again, and delete your own branch of the work that is finished on the server. Your `main` gets the merge too.

**Expected result**

`git branch -r` lists only `origin/main` and `origin/profile-page` (and `origin/HEAD`), and `git branch` lists only `main`, which has Diego's merge.
