```message
Sofia: Someone changed the leaderboard yesterday and now grace has 100 more points. Was that on purpose? Can you look at what that commit did?
```

`git log` gives you the list of commits, like the table of contents of a book.
**git show** opens one of them, like opening the book at one page. It shows the
commit's id, author, date and message, and then what it changed, with the same `-` and
`+` lines as `git diff`.

With nothing after it, it opens the newest commit:

```bash
git show
```

Give it an id, short or full, to open any other commit:

```bash
git show 4f1c2d9
```

### Counting back

Copying ids is boring, and it's easy to get one wrong. So Git also lets you count back
from where you are. You know **HEAD** from the panel: it is where you are now, here the
newest commit. Add `~` and a number to go back: `HEAD~1` is one commit before HEAD, and
`HEAD~2` is two commits before it.

```bash
git show HEAD~1
```

So "the commit before the last one" is always `HEAD~1`, whatever its id is.

---

## Mission: Inside the Leaderboard Commit

Open the commit that changed the leaderboard, the one before your own newest commit,
and see what it changed.

**Expected result**

You see the commit's author and message, and in its changes grace's old score
removed and her new score added.
