```message
Maya: The README says "Lern to code" again! Please fix it right now, in its own commit, "Fix a typo in the README".
You: I'm halfway through the search page, and the gold colours in style.css...
Maya: Stash it all. The new search.html too, or it'll sit in the way.
```

Plain `git stash` takes your changes to **tracked** files. A new file Git doesn't track
yet stays in the folder: it's in the way, and it could slip into the next commit.

`-u` ("untracked") stashes new files too:

```bash
git stash -u
```

Now the folder is truly clean, as in the last commit, and `git stash pop` brings back
everything, the new files included, still untracked.

| Command        | Stashes                       |
| -------------- | ----------------------------- |
| `git stash`    | changes to tracked files      |
| `git stash -u` | those, and new files          |
| `git stash -a` | those, and even ignored files |

`git stash -u -m "search page"` gives it a name as well, as you learned.

---

## Mission: A Clean Folder for the Fix

Put away all your work, the new `search.html` included, so nothing but the fix goes into
the next commit. Fix `Lern` to `Learn` in `README.md` and commit only that, with the
message `Fix a typo in the README`. Then bring all your work back.

**Expected result**

The newest commit fixes the README alone; `search.html` and your colours in `style.css`
are back, not committed, and the stash pile is empty.
