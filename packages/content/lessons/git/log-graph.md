```message
Maya: There's a lot going on in the repo this week. Before standup, can you get a picture of every branch at once?
```

`git log` shows the history of the branch you are on. Three options turn it into a
map of the whole repository:

- `--all` shows the commits of every branch, not only yours;
- `--graph` draws the lines of the history next to the commits, with `|`, `/` and
  `\`;
- `--oneline` keeps one commit a line, so the picture fits.

```bash
git log --graph --oneline --all
```

```text
*   e1f2a3b Merge branch 'login'
|\
| * c4d5e6f Add the login form
* | 7a8b9c0 Fix the menu
|/
* 0d1e2f3 Start the project
```

Each `*` is a commit. A line going off to the side is a branch, and two lines joining
are a merge. It is the same picture as the graph above the terminal, in text.

Add `--decorate` to see the branch names next to their commits.

---

## Mission: The Big Picture

Show the history of every branch at once, drawn as a graph, one line per commit.

**Expected result**

You see Camille's two dark style commits on a line of their own, beside `main`.
