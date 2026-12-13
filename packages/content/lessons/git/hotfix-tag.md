```message
Lukas: Fix looks good. Ship it as 2.1.1: VERSION, the tag, the server. All from ~/hotfix, please.
```

Shipping a patch release is the recap of the Releases part, done in the worktree:

1. `VERSION` up to `2.1.1`, in its own commit;
2. an annotated tag `v2.1.1` on it;
3. the branch and the tag pushed.

Remember that a worktree shares the repository: the tag you make in `~/hotfix` is in
`~/cyberstars` too, and `origin` is the same server. `git push` in `~/hotfix` pushes
`release-2.1`, the branch that folder is on.

---

## Mission: Version 2.1.1

In `~/hotfix`, set `VERSION` to `2.1.1` and commit it as `Set the version to 2.1.1`. Tag
it `v2.1.1`, annotated, with the message `Release 2.1.1`, and push `release-2.1` and the
tag.

**Expected result**

The server's `release-2.1` ends with your fix and then your version commit, with the
annotated tag `v2.1.1` on it.
