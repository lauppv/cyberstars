```message
Lukas: The test server says it runs commit df57833. Which version is that, in words people understand?
Lukas: And while you're at it: what would your own build be called right now, with your change to index.html not committed?
```

An id like `df57833` tells people nothing about where a commit stands. Is it before
version 2.0? Long after? **git describe** gives a commit a name people can read, made
from the newest annotated tag behind it:

```bash
git describe
```

```text
v2.0-7-g058e2f8
```

Read it in three parts: the tag `v2.0`, then `7` commits on top of it, then the commit
itself, `g` (for "git") and its short id. So: "seven commits after version 2.0". On a
commit that has a tag, it is just the tag's name: `v2.0`.

It takes a commit, like most commands: `git describe HEAD~2`, or an id. `--dirty` adds
`-dirty` when your folder has changes that are not committed, so a build made from them
can't pass for the real commit:

```bash
git describe --dirty
```

```text
v2.0-7-g058e2f8-dirty
```

Builds and error reports often use this as their version name. Only annotated tags
count; `--tags` takes the plain ones too.

---

## Mission: Name the Builds

Use `git describe` to tell Lukas which version commit `df57833` is, and then the name of
your own build now, marked as having uncommitted changes.

**Expected result**

Git printed `v2.0-4-gdf57833` and `v2.0-7-g058e2f8-dirty`.
