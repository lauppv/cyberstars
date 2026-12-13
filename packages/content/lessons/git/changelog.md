```message
Maya: Version 2.1 needs its changelog: what changed since 2.0, one line per commit. Can you put it in CHANGELOG.md and commit it?
Maya: Oh, and who did the most work since 2.0? I want to thank them in the release post.
```

A tag is a commit, so ranges work with tags: `v2.0..HEAD` is every commit since 2.0.
`--format` writes each one the way you want, here as a list item:

```bash
git log --format='- %s' v2.0..HEAD
```

`%s` is the subject; others are `%an` (author), `%h` (short id) and `%ad` (date). With
`>` the list goes into a file instead of the screen.

To count who wrote what, **git shortlog** groups commits by author. `-s` gives only the
counts, `-n` sorts by them:

```bash
git shortlog -sn v2.0..HEAD
```

```text
     3	Sofia Rossi
     2	Diego Herrera
     1	Maya Thompson
     1	Oliver Bennett
```

Give `shortlog` a range or a branch: alone, in a terminal like this one, it waits for a
log on its input and prints nothing.

---

## Mission: The 2.1 Changelog

Write `CHANGELOG.md` with one line `- <subject>` for each commit since `v2.0`, newest
first, nothing else in it. Commit it with the message `Add the changelog`. Then show who
made the most commits since `v2.0`.

**Expected result**

The newest commit adds `CHANGELOG.md` with the seven lines, and Git showed Sofia Rossi
first, with 3 commits.
