```message
Lukas: The test server says it runs commit df57833. Which version is that, in words people understand?
Lukas: And while you're at it: what would your own build be called right now, with your change to index.html not committed?
```

An id like `d78c50d` tells people nothing about where a commit stands. Is it before
version 0.1? Long after? **git describe** gives a commit a name people can read, made
from the newest annotated tag behind it:

Try it in the playground. In its practice repository the annotated tag `v0.1` is on
`Add the scores`, two commits before the newest:

```playground
tagged
```

```bash
git describe
```

```text
v0.1-2-gd78c50d
```

Read it in three parts: the tag `v0.1`, then `2` commits on top of it, then the commit
itself, `g` (for "git") and its short id. So: "two commits after version 0.1". On a
commit that has a tag, it is just the tag's name: `git describe HEAD~2` says `v0.1`.

It takes a commit, like most commands: `git describe HEAD~2`, or an id. `--dirty` adds
`-dirty` when your folder has changes that are not committed (in the playground, `scores.txt` has one), so a build made from them
can't pass for the real commit:

```bash
git describe --dirty
```

```text
v0.1-2-gd78c50d-dirty
```

Builds and error reports often use this as their version name. Only annotated tags
count; `--tags` takes the plain ones too.

---

## Mission: Name the Builds

Tell Lukas which version commit `df57833` is, in words people understand. Then give the name of your own build now, marked as having uncommitted changes.

**Expected result**

Git printed both names: the one for `df57833`, and your build's, with its mark for uncommitted changes.
