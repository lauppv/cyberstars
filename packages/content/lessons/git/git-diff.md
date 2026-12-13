```message
Camille: I changed two things in style.css yesterday and I don't remember which. Can you look? Don't commit anything yet.
```

`git status` says which files changed. **git diff** shows how: every line that is
different from the last commit.

```bash
git diff
```

```text
diff --git a/menu.css b/menu.css
index 3b18e51..a4c2f0d 100644
--- a/menu.css
+++ b/menu.css
@@ -1,3 +1,3 @@
 nav {
-  color: white;
+  color: gold;
 }
```

How to read it:

- `--- a/menu.css` is the file as it was in the last commit, `+++ b/menu.css` the
  file as it is now;
- `@@ -1,3 +1,3 @@` says where the change is: from line 1, 3 lines;
- a line starting with `-` was removed, a line starting with `+` was added. A
  changed line shows as both: the old one removed, the new one added;
- the lines with a space in front did not change. Git shows them so you see where
  you are.

In the terminal, removed lines are red and added lines green.

`git diff` shows only changes that are **not staged**. A new file Git does not look
after yet is not in it either. Give it a file name to see only that file:
`git diff menu.css`.

---

## Mission: What Did Camille Change?

Show the changes in `cyberstars` that are not committed yet, so you can tell Camille
which two lines she changed.

**Expected result**

You see two lines of `style.css` removed and two lines added in their place.
