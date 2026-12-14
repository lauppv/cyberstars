```message
Oliver: Diego "sorted" the leaderboard by name, and now the scores are next to the wrong people. Camille committed after him, so we can't just drop the last commit. Can you bring the leaderboard back as it was before Diego's change?
```

`git restore` takes a file back to the last commit. But what if the file broke a few
commits ago? With `--source`, `git restore` takes it back to **any** commit you name:

```bash
git restore --source 018aa37 colours.css
```

The file in your folder becomes the version from that commit. Nothing else changes:
not the other files, not the history. Then you look at it, stage it and commit it, like
any other change.

You can name the commit by its id, or by counting back from HEAD:

```bash
git restore --source HEAD~8 colours.css
```

To find the right commit, `git log` with the file's name lists only the commits that
changed that file:

```bash
git log --oneline colours.css
```

Try it all in the playground, on the practice repository:

```playground
history
```

```text
670c6ab Fix the heading colour
018aa37 Add the colours
```

`018aa37` added the file with an orange heading, and `670c6ab` made it teal. Run
`git restore --source 018aa37 colours.css`, then `git diff` shows the file back to
orange, not committed yet:

```text
diff --git a/colours.css b/colours.css
index 24cddd2..722e32a 100644
--- a/colours.css
+++ b/colours.css
@@ -1,3 +1,3 @@
 h1 {
-  color: teal;
+  color: orange;
 }
```

The good version is in the commit **before** the one that broke the file.

---

## Mission: The Old Leaderboard

Bring `leaderboard.txt` back to how it was before Diego's change, and commit it.
Camille's footer style must stay.

**Expected result**

Your new commit has the leaderboard as it was before Diego's commit, and `style.css`
still has Camille's footer.
