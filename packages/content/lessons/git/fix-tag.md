```message
Lukas: Your tag v2.1 is on main's newest commit, Add dark mode. It should be on the release branch, on Set the version to 2.1.0. Good thing you haven't pushed it yet.
Lukas: Put it right, with the message Release 2.1, and send it to the server.
```

A tag never moves on its own, and `git tag` refuses a name that is already taken. So to
put a tag somewhere else, you delete it and make it again, on the commit you want. Give
the commit (or a branch, for its newest commit) right after the tag's name:

Try it in the playground. In its practice repository, `v0.2` is on `main`'s newest
commit, `Add a lesson about lists`, and belongs on `release-0.2`'s
`Set the version to 0.2.0`:

```playground
wrong-tag
```

```bash
git tag -d v0.2
git tag -a v0.2 release-0.2 -m "Release 0.2"
```

Remember: `git push` sends branches, never tags. Push a tag by its name, or every tag
you have with `--tags`:

```bash
git push origin v0.2
git push --tags
```

`git log --oneline -1 v0.2` shows which commit a tag is on. In the playground it says
`74c1652 Add a lesson about lists` before the fix and `6c843ab Set the version to 0.2.0`
after it.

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
