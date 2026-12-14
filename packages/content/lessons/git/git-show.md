```message
Sofia: Someone changed the leaderboard yesterday and now grace has 100 more points. Was that on purpose? Can you look at what that commit did?
```

`git log` gives you the list of commits, like the table of contents of a book.
**git show** opens one of them, like opening the book at one page. It shows the
commit's id, author, date and message, and then what it changed, with the same `-` and
`+` lines as `git diff`.

Try it in the playground, on the practice repository. With nothing after it,
`git show` opens the newest commit:

```playground
practice
```

```bash
git show
```

```text
commit 017afad00a318ce8e2b54bf933d391fbc3753202
Author: Oliver Bennett <oliver@example.com>
Date:   Thu Feb 5 15:45:00 2026 +0000

    Add a lesson about loops

diff --git a/lessons/loops.md b/lessons/loops.md
new file mode 100644
index 0000000..70db10f
--- /dev/null
+++ b/lessons/loops.md
@@ -0,0 +1,3 @@
+# Loops
+
+A for loop repeats code.
```

The top part is the commit, as `git log` shows it. The bottom part is its diff:
`lessons/loops.md` is a new file (`new file mode`, and `/dev/null` as its old version,
which means "nothing"), and all three of its lines are added.

Give it an id, short or full, to open any other commit. `git show 018aa37` opens
Sofia's commit, which added `colours.css`:

```bash
git show 018aa37
```

### Counting back

Copying ids is boring, and it's easy to get one wrong. So Git also lets you count back
from where you are. You know **HEAD** from the panel: it is where you are now, here the
newest commit. Add `~` and a number to go back: `HEAD~1` is one commit before HEAD, and
`HEAD~2` is two commits before it.

```bash
git show HEAD~2
```

In the playground, `HEAD~2` is `bea0828`, the commit that added the scores, and
`HEAD~1` is the one in between. So "the commit before the last one" is always `HEAD~1`,
whatever its id is.

---

## Mission: Inside the Leaderboard Commit

Open the commit that changed the leaderboard, the one before your own newest commit,
and see what it changed.

**Expected result**

You see the commit's author and message, and in its changes grace's old score
removed and her new score added.
