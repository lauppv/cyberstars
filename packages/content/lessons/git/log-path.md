```message
Camille: The page style has changed a lot since March. Which commits touched style.css? Only those.
```

Give `git log` a path after `--`, and it keeps only the commits that changed that file
or folder:

```bash
git log --oneline -- lessons
```

The `--` means "what follows are paths, not branches or options". Git can often guess
without it, but with it the command always reads the same.

Several paths work too: `git log -- index.html style.css`. And the other options mix
in: `git log --author=Diego -- index.html` is Diego's commits to the home page.

---

## Mission: The Style's History

List the commits that changed `style.css`, one line each.

**Expected result**

Every commit that changed `style.css`, newest first, one line each.
