```message
Lukas: Release day! What's on main now is version 1.0. Can you mark it, so we can always find it? An annotated tag, v1.0, with the message "First release".
```

A branch moves up with every commit. But sometimes you want a name that stays on one
commit forever, like the version you released to the world. That is a **tag**, like a
sticky label you put on one page of the diary.

```bash
git tag v2.3
```

This puts the tag `v2.3` on the commit you are on. It never moves. In the panel, a tag
shows next to its commit with a small tag icon.

A tag like that is only a name. An **annotated** tag also keeps who made it, when, and
a message, like a commit does. To annotate means to add notes. Releases use annotated
tags:

```bash
git tag -a v2.3 -m "Faster search"
```

`-a` makes it annotated, and `-m` gives the message, as with `git commit`.

`git tag` with no name lists all the tags. `git show v2.3` opens one: first the tag's
message, then the commit it sits on.

Try them in the playground, on the practice repository. Put an annotated tag on its
newest commit, list the tags, and open it with `git show`: the first lines say
`tag v2.3` and `Tagger: You <you@example.com>`, then comes your message.

```playground
history
```

---

## Mission: Version 1.0

Put an annotated tag `v1.0` on the newest commit of `main`, with the message
`First release`.

**Expected result**

`git tag` lists `v1.0`, and `git show v1.0` shows your message and then the commit
`Add a footer`.
