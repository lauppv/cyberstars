```message
Maya: Version 2.1 needs its changelog: what changed since 2.0, one line per commit. Can you put it in CHANGELOG.md and commit it?
Maya: Oh, and who did the most work since 2.0? I want to thank them in the release post.
```

A **changelog** is a list of what changed in each version, for the people who use the
project. Git can write most of it for you.

A tag is a name for a commit, so ranges work with tags too: `v2.0..HEAD` is every commit
since version 2.0. And `--format` writes each commit the way you want, here as a list
item:

```bash
git log --format='- %s' v2.0..HEAD
```

In the format, `%s` stands for the subject. Others are `%an` (the author's name), `%h`
(the short id) and `%ad` (the date). Add `>` and a file name to send the list into a
file instead of the screen.

To count who wrote what, you know **git shortlog** from the history part. Give it the
range, so it counts only those commits:

```bash
git shortlog -sn v2.0..HEAD
```

```text
     3	Sofia Rossi
     2	Diego Herrera
     1	Maya Thompson
     1	Oliver Bennett
```

---

## Mission: The 2.1 Changelog

Write `CHANGELOG.md` with one line `- <subject>` for each commit since `v2.0`, newest
first, nothing else in it. Commit it with the message `Add the changelog`. Then show who
made the most commits since `v2.0`.

**Expected result**

The newest commit adds `CHANGELOG.md` with the seven lines, and Git showed Sofia Rossi
first, with 3 commits.
