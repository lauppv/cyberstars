```message
Camille: file2 is dark now, and I never asked for that! Can you put it back as it was right before it went dark? Leave file1 alone, the dark is fine there.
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

## Mission: file2 Before the Dark

Find the commit that made `file2` dark, and put `file2` back as it was just before it. Commit the change. `file1` stays as it is.

**Expected result**

Your new commit changes only `file2`, back to what it said before the dark.
