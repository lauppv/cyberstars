```message
Maya: There's a lot going on in the repo this week. Before standup, can you get a picture of every branch at once?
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
*   247b010 Merge branch 'scores-table'
|\
| * e6ea7ad Add kim to the scores
* | 2266b82 Add a search box
|/
| * 533c931 Try a red heading
|/
* 017afad Add a lesson about loops
* d118989 Say hello on the home page
* bea0828 Add the scores
* 018aa37 Add the colours
* b07ca94 Start the practice site
```

Let's read it from the bottom up, like the history grew. Each `*` is a commit. After
`Add a lesson about loops`, the line splits three ways. `Try a red heading` is on a
branch of its own and joins nothing. The other two sides got `Add a search box` and
`Add kim to the scores`, and at the top they join again in the merge commit. Without
`--all`, Camille's red heading wouldn't be there at all. It is
the same kind of picture as the drawings in these lessons, made with letters. From now on
you'll use it instead of them, as programmers do every day.

Add `--decorate` to see the branch names next to their commits.

---

## Mission: The Big Picture

Show the history of every branch at once, drawn as a graph, one line per commit.

**Expected result**

You see Camille's two dark style commits on a line of their own, beside `main`.
