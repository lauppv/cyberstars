```message
Maya: Version 2.1 needs its changelog: what changed since 2.0, one line per commit. Can you put it in CHANGELOG.md and commit it?
Maya: Oh, and who did the most work since 2.0? I want to thank them in the release post.
```

A **changelog** is a list of what changed in each version, for the people who use the
project. Git can write most of it for you.

A tag is a name for a commit, so ranges work with tags too: `v0.1..HEAD` is every commit
since version 0.1. And `--format` writes each commit the way you want, here as a list
item:

Try it in the playground, where the practice repository has five commits since its tag
`v0.1`:

```playground
tagged-history
```

```bash
git log --format='- %s' v0.1..HEAD
```

```text
- Say who to ask for help
- Fix the hello line
- Add a lesson about lists
- Add kim to the scores
- Fix the heading colour
```

In the format, `%s` stands for the subject. Others are `%an` (the author's name), `%h`
(the short id) and `%ad` (the date). Add `>` and a file name to send the list into a
file instead of the screen.

To count who wrote what, you know **git shortlog** from the history part. Give it the
range, so it counts only those commits:

```bash
git shortlog -sn v0.1..HEAD
```

```text
     1	Camille Laurent
     1	Diego Herrera
     1	Lukas Weber
     1	Oliver Bennett
     1	Sofia Rossi
```

Here every teammate wrote one, so `-n` sorts them by name.

---

## Mission: The 2.1 Changelog

Write `CHANGELOG.md` with one line `- <subject>` for each commit since `v2.0`, newest first, nothing else in it, and commit it with the message `Add the changelog`. Then find out who made the most commits since `v2.0`.

**Expected result**

The newest commit adds the changelog, one line per commit since `v2.0`, and Git showed who made the most commits since then.
