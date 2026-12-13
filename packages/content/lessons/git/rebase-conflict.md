```message
Maya: Diego made the title louder on main, and your branch renames it. When you rebase you'll get a conflict. Keep your title, CyberStars Academy.
```

A rebase makes your commits again one by one, so a conflict can stop it at any of
them. Git says which commit it could not apply:

```text
CONFLICT (content): Merge conflict in index.html
error: could not apply 4b0841d... Rename the site
```

You solve it as always: fix the file, remove the markers, `git add` it. Then, instead
of committing, tell the rebase to go on:

```bash
git rebase --continue
```

The rebase makes the commit, with its old message, and goes on to the next one. When
there are none left, it's done. `git rebase --abort` puts everything back as before
the rebase, like `git merge --abort`.

### The sides are the other way round

During a rebase, the base comes first: Git stands on `main` and adds your commit to
it. So in the markers, `HEAD` is **main's** side, and the other side is your commit.
The same goes for `git checkout --ours` (main's version) and `--theirs` (your
commit's). It confuses everybody at first: read the markers, not the words.

---

## Mission: Your Title on Top

Move your branch `title` on top of `main`, and keep your title, `CyberStars Academy`.

**Expected result**

The rebase is finished, your commit sits on top of Diego's, and its `index.html` has
`<h1>CyberStars Academy</h1>` with no conflict markers.
