```message
Maya: There's a lot going on in the repo this week. Before standup: which branches have work that isn't in main yet, and how many commits does each have?
```

`git log` normally shows the history of the branch you are on, and nothing else. Three
options turn it into a map of the whole repository:

- `--all` shows the commits of every branch, not only yours;
- `--graph` draws the lines of the history next to the commits, with `|`, `/` and `\`;
- `--oneline` keeps one commit a line, so the picture fits on the screen.

Here they are on the playground's practice repository:

```bash
git log --graph --oneline --all
```

```playground
branches
```

```text
*   d507ccb Merge branch 'edit-note2'
|\
| * 073d492 Change note2 on edit-note2
* | 38ebfd2 Add note4
|/
| * d3ef7fb Try red paint
|/
* 2580377 Change note2
* f988d98 Change note1
* 14c016b Add note3
* a9aeef2 Add note2
* 8a1abf7 Add note1
```

Let's read it from the bottom up, like the history grew. Each `*` is a commit. After
`Change note2`, the line splits three ways. `Try red paint` is on a branch of its own and
joins nothing. The other two sides got `Add note4` and `Change note2 on edit-note2`, and
at the top they join again in the merge commit. Without `--all`, Camille's red paint
wouldn't be there at all. It is the same kind of picture as the drawings in these lessons, made with letters. From now on
you'll use it instead of them, as programmers do every day.

Add `--decorate` to see the branch names next to their commits.

---

## Mission: The Big Picture

Get a picture of every branch at once, so you can answer Maya: which branches have work that `main` doesn't have, and how much.

**Expected result**

You see Camille's two commits on `file4` on a line of their own, beside `main`, and Oliver's one.
