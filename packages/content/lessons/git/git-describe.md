```message
Lukas: The test server says it runs commit df57833. Which version is that, in words people understand?
Lukas: And while you're at it: what would your own build be called right now, with your change to index.html not committed?
```

An id like `df57833` tells nothing about where a commit stands. **git describe** names a
commit after the newest annotated tag behind it:

```bash
git describe
```

```text
v2.0-7-g058e2f8
```

Read it as: tag `v2.0`, then `7` commits on top, and the commit itself, `g` (for git)
and its short id. On a tagged commit it is the tag's name alone: `v2.0`.

It takes a commit, like most commands: `git describe HEAD~2`, or an id. `--dirty` adds
`-dirty` when the folder has changes not committed, so a build made from them can't pass
for the real commit:

```bash
git describe --dirty
```

```text
v2.0-7-g058e2f8-dirty
```

Builds and error reports use it as their version name. Only annotated tags count;
`--tags` takes plain ones too.

---

## Mission: Name the Builds

Use `git describe` to tell Lukas which version commit `df57833` is, and then the name of
your own build now, marked as having uncommitted changes.

**Expected result**

Git printed `v2.0-4-gdf57833` and `v2.0-7-g058e2f8-dirty`.
