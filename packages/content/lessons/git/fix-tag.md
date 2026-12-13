```message
Lukas: Your tag v2.1 is on main's newest commit, Add dark mode. It should be on the release branch, on Set the version to 2.1.0. Good thing you haven't pushed it yet.
Lukas: Put it right, with the message Release 2.1, and send it to the server.
```

A tag never moves on its own, and `git tag` refuses a name that is already taken. So to
put a tag somewhere else, you delete it and make it again, on the commit you want. Give
the commit (or a branch, for its newest commit) right after the tag's name:

```bash
git tag -d v2.1
git tag -a v2.1 release-2.1 -m "Release 2.1"
```

Remember: `git push` sends branches, never tags. Push a tag by its name, or every tag
you have with `--tags`:

```bash
git push origin v2.1
git push --tags
```

`git log --oneline -1 v2.1` shows which commit a tag is on.

Once a tag is on the server, don't move it: your teammates may have fetched it already,
and Git won't update a tag they have. Make a new version instead, `v2.1.1`. A tag pushed
by mistake is deleted on the server like a branch: `git push origin --delete v2.1`.

---

## Mission: The Right Commit

Put the tag `v2.1` on the newest commit of `release-2.1`, as an annotated tag with the
message `Release 2.1`, and send it to the server.

**Expected result**

The server has the annotated tag `v2.1` on `Set the version to 2.1.0`, with the message
`Release 2.1`.
