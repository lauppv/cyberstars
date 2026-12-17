```message
Diego: Remember the menu you stashed last week? main has moved since, I made the title louder: pop it on main now and it'll clash. Put it on a branch of its own, menu, starting where you were when you stashed it, and commit it there. Your other stash can stay where it is.
```

A stash remembers the commit it was made on. If the branch moved on a lot since then,
`git stash pop` may clash with the new commits and give you a conflict.
**git stash branch** avoids that. It makes a new branch that starts at the stash's own
commit, switches to it, and pops the stash there, where it fits for sure:

```bash
git stash branch search
```

Try it in the playground. In its practice repository, a stash changed the home page's
title, and Diego made the same title louder on `main` since. `git stash pop` there
stops on a conflict in `home.html` (and keeps the stash). `git stash branch search`
instead answers:

```playground
old-stash
```

```text
Switched to a new branch 'search'
On branch search
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   home.html

no changes added to commit (use "git add" and/or "git commit -a")
```

The last line, `Dropped refs/stash@{0}` and an id, says the stash left the pile.

Where does the new branch start? Look at the history:

```bash
git log --oneline --graph --all --decorate -3
```

```text
* e0bd35e (main) Make the title louder
* d118989 (HEAD -> search) Say hello on the home page
* bea0828 Add the scores
```

`search` is on `Say hello on the home page`, the commit the stash was made on. `main` is
one commit above it, with Diego's louder title. Your changes are in the folder, not
committed yet.

Then commit the changes there, like any work on a branch. Later the branch is merged or
rebased like any other, and if there is a conflict, you solve it then, calmly.

With several stashes, name the one you want: `git stash branch search stash@{1}`.

---

## Mission: The Menu Gets a Branch

Turn your stashed menu into a commit on a new branch `menu`, which starts where you were when you stashed it. Your other stash stays on the pile.

**Expected result**

A branch `menu`, starting at `Add a footer`, with one new commit holding the menu; `main` is unchanged and only the other stash is left.
