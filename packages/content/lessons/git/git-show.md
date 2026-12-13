```message
Sofia: Someone changed the leaderboard yesterday and now grace has 100 more points. Was that on purpose? Can you look at what that commit did?
```

`git log` lists commits. **git show** opens one: its id, author, date and message,
and then its changes, in the same form as `git diff`.

With no id, it shows the newest commit:

```bash
git show
```

Give it an id, short or long, to open any other:

```bash
git show 4f1c2d9
```

You can also count back from where you are. **HEAD** is the commit you are on, and
`~` goes back: `HEAD~1` is the commit before it, `HEAD~2` the one before that.

```bash
git show HEAD~1
```

This is handy because you don't need to copy an id: "the one before the last" is
always `HEAD~1`.

---

## Mission: Inside the Leaderboard Commit

Open the commit that changed the leaderboard, the one before your own newest commit,
and see what it changed.

**Expected result**

You see the commit's author and message, and in its changes grace's old score
removed and her new score added.
