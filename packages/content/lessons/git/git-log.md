```message
Oliver: Hey, quick question. Camille made two commits about the style, and I need their ids for a bug report. Can you find them?
```

You already know **git log**: it prints every commit, newest first. With a long
history that is a lot to read, so `git log` takes options that show less.

`--oneline` shows each commit on one line, its short id and its message:

```bash
git log --oneline
```

```text
4f1c2d9 Fix the login button
a17e0b3 Add a search box
02bc6aa Start the project
```

The short id is the first seven characters of the long one. Git takes it anywhere
the long id works.

`-n` with a number shows only that many commits, the newest ones. `-3` is short for
`-n 3`:

```bash
git log --oneline -2
```

`--author` shows only the commits of one person. Git compares it with the author's
name and email, so a part of the name is enough:

```bash
git log --author=Lena
```

You can put options together, in any order. When the history is longer than the
screen, `git log` shows it one page at a time: press the space bar for the next
page and `q` to stop.

---

## Mission: Camille's Commits

Oliver needs Camille's commits, and only hers. List them, one line each.

**Expected result**

Two lines, each a short id and a message, both commits made by Camille.
