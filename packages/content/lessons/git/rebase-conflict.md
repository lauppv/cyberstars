```message
Maya: Diego made the title louder on main, all capitals. Your branch renames it to CyberStars Academy, so you'll get a conflict when you rebase. We want both ideas: the new name, as loud as Diego's.
```

A rebase makes your commits again one by one, so a conflict can stop it at any of them.
Git tells you which commit it couldn't make again. Try it in the playground: in its
practice repository your branch `greeting` says "Hello there" in the home page's title,
and Diego made the same title louder on `main`. On `greeting`, run `git rebase main`.
Among Git's hints, these two lines say what happened:

```playground
clash
```

```text
CONFLICT (content): Merge conflict in home.html
error: could not apply 37807cb... Say hello there
```

You solve it as always: make the file say what it should, with no markers, and
`git add` it. `home.html` is one line long, so you can write it again whole with `echo`.
Then, instead of committing, tell the rebase to go on:

```bash
git rebase --continue
```

The rebase makes the commit, with its old message, and goes on to the next one. When
none are left, it's done. If you want out, `git rebase --abort` puts everything back as
it was before the rebase, like `git merge --abort`.

### The sides are the other way round

There is one surprise. During a rebase, Git first stands on `main`, then adds your
commits on top. So in the markers, `HEAD` is **main's** side, and the other side is your
commit, the opposite of a merge. The same goes for `git checkout --ours` (main's
version) and `--theirs` (your commit's). It confuses everybody at first. The tip: read
the lines between the markers, not the names on them.

### One word in a longer file

`echo` writes a whole file again, which is fine for a one-line file. In a longer one, such
as an HTML page, `sed` changes only the words you name: `sed -i 's/old/new/' file` puts
`new` in place of the first `old` on each line and leaves the rest of the file as it was.
`sed -i 's/Hello/Hi/' home.html` turns every line's first `Hello` into `Hi`.

---

## Mission: Both Titles in One

Move your branch `title` on top of `main`. The page's title must have both changes: your new name, in Diego's capitals.

**Expected result**

The rebase is finished, your commit sits on top of Diego's, and its `index.html` has `<h1>CYBERSTARS ACADEMY</h1>` with no conflict markers.
