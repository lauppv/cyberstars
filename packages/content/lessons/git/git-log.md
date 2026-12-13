```message
Oliver: Hey, quick question. Camille made two commits about the style, and I need their ids for a bug report. Can you find them?
```

In the first lesson you met **git log**: it prints every commit, newest first. That's
fine for six commits. But real projects have hundreds or thousands of them, far too many
to read. So `git log` takes **options**: extra words after the command that change what
it shows. An option starts with `-` or `--`.

The most useful one is `--oneline`. It shows each commit on one line, with only its
short id and its message:

```bash
git log --oneline
```

```text
4f1c2d9 Fix the login button
a17e0b3 Add a search box
02bc6aa Start the project
```

Remember the short id? It is the first seven characters of the full id, the same code
you see in the panel next to each dot. Git accepts it anywhere the full id works.

To see only the newest few commits, give a number with `-n`: `git log -n 3` shows
three. There is an even shorter way to write it, `-3`:

```bash
git log --oneline -2
```

To see only one person's commits, use `--author`:

```bash
git log --author=Lena
```

Git looks for that text in each author's name and email, so a part of the name is
enough: `Lena` finds Lena Fischer.

You can put several options together, in any order: `git log --oneline -2` and
`git log -2 --oneline` do the same thing.

On your own computer, when the history is longer than the screen, `git log` shows it
one page at a time. Press the space bar for the next page, and `q` to stop.

---

## Mission: Camille's Commits

Oliver needs Camille's commits, and only hers. List them, one line each.

**Expected result**

Two lines, each a short id and a message, both commits made by Camille.
