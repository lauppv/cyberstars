```message
Oliver: file3 is all mixed up since last week, someone changed it. Two people committed after that, so we can't just drop the last commit. Can you bring file3 back as it was before?
```

`git restore` takes a file back to the last commit. But what if the file broke a few
commits ago? With `--source`, `git restore` takes it back to **any** commit you name:

```bash
git restore --source 14c016b note3
```

The file in your folder becomes the version from that commit. Nothing else changes:
not the other files, not the history. Then you look at it, stage it and commit it, like
any other change.

You can name the commit by its id, or by counting back from HEAD:

```bash
git restore --source HEAD~7 note3
```

To find the right commit, `git log` with the file's name lists only the commits that
changed that file:

```bash
git log --oneline note3
```

Try it all in the playground, on the practice repository:

```playground
history
```

```text
7093d0b Fix note3
14c016b Add note3
```

`14c016b` added the file with `water the plants`, and `7093d0b` added `on Monday`. Run
`git restore --source 14c016b note3`, then `git diff` shows the file back to its first
line, not committed yet:

```text
diff --git a/note3 b/note3
index 7f72b55..b9feddc 100644
--- a/note3
+++ b/note3
@@ -1 +1 @@
-water the plants on Monday
+water the plants
```

The good version is in the commit **before** the one that broke the file.

---

## Mission: The Old file3

Bring `file3` back to how it was before it got mixed up, and commit it. Every other file stays as it is now.

**Expected result**

Your new commit has `file3` as it was before the mix-up, and the other files keep the team's newest changes.
