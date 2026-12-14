```message
Camille: I changed two things in style.css yesterday and I don't remember which. Can you look? Don't commit anything yet.
```

`git status` tells you **which** files changed. It doesn't tell you **what** changed
inside them. For that, there is **git diff**.

Do you know the "spot the difference" game, with two pictures side by side? `git diff`
plays it for you. It compares every file with the last commit and shows only the lines
that are different.

Try it in the playground. In its practice repository someone changed one colour in
`colours.css` and didn't commit it yet:

```playground
new-colour
```

```bash
git diff
```

```text
diff --git a/colours.css b/colours.css
index 722e32a..6345fd3 100644
--- a/colours.css
+++ b/colours.css
@@ -1,3 +1,3 @@
 h1 {
-  color: orange;
+  color: green;
 }
```

It looks scary the first time, so let's read it one line at a time:

- `diff --git a/colours.css b/colours.css` names the file. `a/` is the old version and `b/`
  the new one;
- `index 722e32a..6345fd3 100644` is mostly for Git itself: short ids of the old and
  the new version of the file, and `100644`, which means "a normal file". You can skip
  this line;
- `--- a/colours.css` is the file as it was in the last commit, and `+++ b/colours.css`
  the file as it is now;
- `@@ -1,3 +1,3 @@` says where in the file you are. `-1,3` means "in the old file,
  starting at line 1, 3 lines", and `+1,3` means the same for the new file;
- then come the lines themselves. A line that starts with `-` was removed, and a line
  that starts with `+` was added. A line that starts with a space did not change: Git
  shows a few of those so you can see where the change is.

So here, in `colours.css`, the line `color: orange;` became `color: green;`. When you change
a line, Git shows it twice: the old line removed, the new line added. In the terminal,
removed lines are red and added lines are green, so they are easy to spot.

Two things to know:

- `git diff` shows only changes that are **not staged** yet. Once you `git add` a
  file, its changes leave `git diff`. The next lesson shows how to see them again;
- a new file that Git doesn't track yet isn't in `git diff` either.

To see only one file, give its name: `git diff colours.css`.

---

## Mission: What Did Camille Change?

Show the changes in `cyberstars` that are not committed yet, so you can tell Camille
which two lines she changed.

**Expected result**

You see two lines of `style.css` removed and two lines added in their place.
