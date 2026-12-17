```message
Maya: The README says "Lern to code" again! My last commit brought the typo back, it was right before it. Please fix it right now, in its own commit, "Fix a typo in the README".
You: I'm halfway through the search page, and the gold colours in style.css...
Maya: Stash it all. The new search.html too, or it'll sit in the way.
```

Plain `git stash` takes only your changes to **tracked** files, the ones Git already
knows. A new file that Git doesn't track yet stays in the folder. There it's in the way,
and it could slip into the next commit by accident.

`-u` ("untracked") puts new files aside too:

```bash
git stash -u
```

Try it in the playground. In its practice repository, `colours.css` has a new colour
and `contact.html` is a new file. A plain `git stash` leaves the new file behind:
`git stash`, then `git status --short`, still shows `?? contact.html`. Bring the
colour back with `git stash pop`, then try `git stash -u`:

```playground
new-file
```

```text
Saved working directory and index state WIP on main: 017afad Add a lesson about loops
```

Now the folder is really clean, exactly as in the last commit: `git status` says
"nothing to commit, working tree clean". And `git stash pop`
brings everything back, the new files included, still untracked.

| Command        | Puts aside                    |
| -------------- | ----------------------------- |
| `git stash`    | changes to tracked files      |
| `git stash -u` | those, and new files          |
| `git stash -a` | those, and even ignored files |

You can name it as well, as you learned: `git stash -u -m "contact page"`.

---

## Mission: A Clean Folder for the Fix

Put away all your work, the new `search.html` included, so nothing but the fix goes into
the next commit. Fix `Lern` to `Learn` in `README.md` and commit only that, with the
message `Fix a typo in the README`. Then bring all your work back.

`README.md` has more than one line, so don't write it again with `echo`: Maya says it was
right before her last commit, so take the file back from there.

**Expected result**

The newest commit fixes the README alone; `search.html` and your colours in `style.css`
are back, not committed, and the stash pile is empty.
