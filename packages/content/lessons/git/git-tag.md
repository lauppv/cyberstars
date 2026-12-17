```message
Lukas: Release day! Version 1.0 is everything up to Camille's last commit. Diego's commit after it isn't tested yet, so it isn't in. Can you mark it? An annotated tag, v1.0, with the message "First release".
```

A branch moves up with every commit. But sometimes you want a name that stays on one
commit forever, like the version you released to the world. That is a **tag**, like a
sticky label you put on one page of the diary.

```bash
git tag v2.3
```

This puts the tag `v2.3` on the commit you are on. It never moves. `git log --decorate`
shows it next to its commit, as `tag: v2.3`.

A tag like that is only a name. An **annotated** tag also keeps who made it, when, and
a message, like a commit does. To annotate means to add notes. Releases use annotated
tags:

```bash
git tag -a v2.3 -m "Faster search"
```

`-a` makes it annotated, and `-m` gives the message, as with `git commit`.

`git tag` with no name lists all the tags. `git show v2.3` opens one: first the tag's
message, then the commit it sits on.

A tag can go on an older commit too: put the commit after the name,
`git tag -a v2.2 HEAD~3 -m "Search"`.

A tag can go on an older commit too: put the commit after the name,
`git tag -a v2.2 HEAD~3 -m "Search"`.

Try them in the playground, on the practice repository. Put an annotated tag on its
newest commit, list the tags, and open it with `git show`: the first lines say
`tag v2.3` and `Tagger: You <you@example.com>`, then comes your message.

```playground
history
```

---

## Mission: Version 1.0

Put an annotated tag `v1.0` with the message `First release` on the last commit that belongs to the release.

**Expected result**

`git show v1.0` shows your message and then Camille's commit `Change file2`.
