```message
Lukas: The release-2.0 branch needs Oliver's footer fix from main, the one that adds the year. But I put the version in the same footer on the release branch, so it'll clash. Keep both: footer.html should say "Made by the CyberStars team, 2026 · v2.0".
```

A cherry-pick puts a commit's change on top of another branch. When that branch changed
the same lines, it stops with a conflict, just like a merge. Try it in the playground:
in its practice repository, Lukas put the version in the home page's hello line on a
`release` branch, and Camille fixed the same line on `main`. On `release`, run
`git cherry-pick main`. Among Git's hints, these two lines say what happened:

```playground
release
```

```text
CONFLICT (content): Merge conflict in home.html
error: could not apply b4d1002... Fix the hello line
```

You know the rest: make the file say what it should, with no markers, and `git add` it.
A file of one line you write again whole, with `echo "the line" > file`. Then, as with a
rebase, tell it to go on:

```bash
git cherry-pick --continue
```

It makes the commit, with the original message and author. If you change your mind,
`git cherry-pick --abort` puts the branch back as it was.

The markers' sides: `HEAD` is the branch you are on, here the release branch, and the
other side is the commit you are picking. In the playground, `cat home.html` shows
them:

```text
<<<<<<< HEAD
<h1>Practice</h1> <p>Try anything here. v1.0</p>
=======
<h1>Practice</h1> <p>Try anything here, nothing breaks.</p>
>>>>>>> b4d1002 (Fix the hello line)
```

---

## Mission: The Fix on the Release

On `release-2.0`, cherry-pick Oliver's commit `Add the year to the footer` from `main`,
and make `footer.html` say `Made by the CyberStars team, 2026 · v2.0`.

**Expected result**

`release-2.0` ends with Oliver's commit, and its `footer.html` is
`Made by the CyberStars team, 2026 · v2.0`, with no markers.
