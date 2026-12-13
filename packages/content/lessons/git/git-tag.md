```message
Lukas: Release day! What's on main now is version 1.0. Can you mark it, so we can always find it? An annotated tag, v1.0, with the message "First release".
```

A branch moves with every commit. Sometimes you want a name that stays on one commit
for good: the version you released. That is a **tag**.

```bash
git tag v2.3
```

This puts the tag `v2.3` on the commit you are on. It never moves.

A tag like that is only a name. An **annotated** tag also keeps who made it, when,
and a message, like a commit does. Releases use annotated tags:

```bash
git tag -a v2.3 -m "Faster search"
```

`-a` makes it annotated, and `-m` gives the message, as with `git commit`.

`git tag` with no name lists the tags, and `git show v2.3` opens one: the tag's
message, then the commit it is on.

---

## Mission: Version 1.0

Put an annotated tag `v1.0` on the newest commit of `main`, with the message
`First release`.

**Expected result**

`git tag` lists `v1.0`, and `git show v1.0` shows your message and then the commit
`Add a footer`.
