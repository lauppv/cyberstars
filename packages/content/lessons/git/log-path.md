```message
Camille: file2 has changed a lot since March. Which commits touched file2? Only those.
```

To see the history of just one file or folder, give its path to `git log`, after `--`:

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git log --oneline -- lists
```

```text
14fb2b9 Add lists/list2
241de17 Add lists/list1
```

Of its ten commits, Git keeps only the two that changed something inside `lists`.

What is the `--` for? It means "everything after this is a path, not an option or the
name of a branch". Most of the time Git could guess without it, but with `--` the
command always means the same thing, even when a file has the same name as a branch.

Several paths work too: `git log -- note1 note2`. And the other options mix
in: `git log --author=Camille -- note1` shows Camille's commits to `note1`.

---

## Mission: The History of file2

List the commits that changed `file2`, one line each.

**Expected result**

Every commit that changed `file2`, newest first, one line each.
