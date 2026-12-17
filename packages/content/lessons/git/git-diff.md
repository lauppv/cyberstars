```message
Camille: I changed two files yesterday and I don't remember what I wrote. Can you look? Don't commit anything yet.
```

`git status` tells you **which** files changed. It doesn't tell you **what** changed
inside them. For that, there is **git diff**.

Do you know the "spot the difference" game, with two pictures side by side? `git diff`
plays it for you. It compares every file with the last commit and shows only the lines
that are different.

Try it in the playground. In its practice repository someone changed the line in
`note1` and didn't commit it yet:

```playground
new-colour
```

```bash
git diff
```

```text
diff --git a/note1 b/note1
index 8d958c4..e1bd44e 100644
--- a/note1
+++ b/note1
@@ -1 +1 @@
-buy milk and bread
+buy milk and eggs
```

It looks scary the first time, so let's read it one line at a time:

- `diff --git a/note1 b/note1` names the file. `a/` is the old version and `b/` the new
  one;
- `index 8d958c4..e1bd44e 100644` is mostly for Git itself: short ids of the old and
  the new version of the file, and `100644`, which means "a normal file". You can skip
  this line;
- `--- a/note1` is the file as it was in the last commit, and `+++ b/note1` the file as
  it is now;
- `@@ -1 +1 @@` says where in the file you are: line 1 of the old file, and line 1 of
  the new one;
- then come the lines themselves. A line that starts with `-` was removed, and a line
  that starts with `+` was added. In a longer file, Git also shows a few lines around
  the change that did not change, each starting with a space, so you can see where the
  change is.

So here, in `note1`, the line `buy milk and bread` became `buy milk and eggs`. When you
change a line, Git shows it twice: the old line removed, the new line added. In the terminal,
removed lines are red and added lines are green, so they are easy to spot.

Two things to know:

- `git diff` shows only changes that are **not staged** yet. Once you `git add` a
  file, its changes leave `git diff`. The next lesson shows how to see them again;
- a new file that Git doesn't track yet isn't in `git diff` either.

To see only one file, give its name: `git diff note1`.

---

## Mission: What Did Camille Change?

Show the changes in `cyberstars` that are not committed yet, so you can tell Camille
which two lines she changed.

**Expected result**

You see one line removed and one line added in its place in `file1`, and the same in
`file3`.
