```message
Sofia: Someone changed file3 yesterday and now it says something else. Was that on purpose? Can you look at what that commit did?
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
commit d962b8f446b68f540ff7c86f7d62ccf603f03198
Author: Maya Thompson <maya@example.com>
Date:   Fri Feb 6 12:10:00 2026 +0000

    Add note4

diff --git a/note4 b/note4
new file mode 100644
index 0000000..1312ff3
--- /dev/null
+++ b/note4
@@ -0,0 +1 @@
+pay the rent
```

The top part is the commit, as `git log` shows it. The bottom part is its diff:
`note4` is a new file (`new file mode`, and `/dev/null` as its old version, which means
"nothing"), and its one line is added.

Give it an id, short or full, to open any other commit. `git show a9aeef2` opens
Sofia's commit, which added `note2`:

```bash
git show a9aeef2
```

### Counting back

Copying ids is boring, and it's easy to get one wrong. So Git also lets you count back
from where you are. **HEAD** is the name for where you are now, here the
newest commit. Add `~` and a number to go back: `HEAD~1` is one commit before HEAD, and
`HEAD~2` is two commits before it.

```bash
git show HEAD~2
```

In the playground, `HEAD~2` is `f988d98`, the commit that changed `note1`, and
`HEAD~1` is the one in between. So "the commit before the last one" is always `HEAD~1`,
whatever its id is.

---

## Mission: Inside the Commit on file3

Open the commit that changed `file3`, the one before your own newest commit, and see
what it changed.

**Expected result**

You see the commit's author and message, and in its changes the old line of `file3`
removed and the new one added.
