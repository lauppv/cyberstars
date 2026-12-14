```message
Camille: The page style has changed a lot since March. Which commits touched style.css? Only those.
```

To see the history of just one file or folder, give its path to `git log`, after `--`:

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git log --oneline -- lessons
```

```text
36b2078 Add a lesson about lists
017afad Add a lesson about loops
```

Of its ten commits, Git keeps only the two that changed something inside `lessons`.

What is the `--` for? It means "everything after this is a path, not an option or the
name of a branch". Most of the time Git could guess without it, but with `--` the
command always means the same thing, even when a file has the same name as a branch.

Several paths work too: `git log -- home.html colours.css`. And the other options mix
in: `git log --author=Camille -- home.html` shows Camille's commits to the home page.

---

## Mission: The Style's History

List the commits that changed `style.css`, one line each.

**Expected result**

Every commit that changed `style.css`, newest first, one line each.
