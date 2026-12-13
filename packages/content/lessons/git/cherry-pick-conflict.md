```message
Lukas: The release-2.0 branch needs Oliver's footer fix from main, the one that adds the year. But I put the version in the same footer on the release branch, so it'll clash. Keep both: "Made by the CyberStars team, 2026 · v2.0".
```

A cherry-pick puts a commit's change on top of another branch. When that branch changed
the same lines, it stops with a conflict, just like a merge:

```text
CONFLICT (content): Merge conflict in index.html
error: could not apply 6a4b918... Add the year to the footer
```

You know the rest: fix the file, remove the markers, `git add` it. Then, as with a
rebase, tell it to go on:

```bash
git cherry-pick --continue
```

It makes the commit, with the original message and author. If you change your mind,
`git cherry-pick --abort` puts the branch back as it was.

The markers' sides: `HEAD` is the branch you are on, here the release branch, and the
other side is the commit you are picking.

---

## Mission: The Fix on the Release

On `release-2.0`, cherry-pick Oliver's commit `Add the year to the footer` from `main`,
and make the footer read `Made by the CyberStars team, 2026 · v2.0`.

**Expected result**

`release-2.0` ends with Oliver's commit, and its footer is
`<footer>Made by the CyberStars team, 2026 · v2.0</footer>`, with no markers.
