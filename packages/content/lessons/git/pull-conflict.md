```message
Oliver: I added margaret to the leaderboard, 905 points.
You: Oh no, I added alan, 870, on the same line! It's in my last commit.
Oliver: Then you'll get a conflict when you pull. Keep both, sorted by score: margaret 4th, alan 5th.
```

A pull is a fetch and a merge, so it can have a conflict too, when you and a teammate
changed the same lines. You solve it exactly like a conflict between branches:

1. `git pull` stops and names the file in conflict;
2. make the file say what it should, with no markers left;
3. `git add` the file, then `git commit --no-edit` to finish the merge;
4. `git push`, so the server gets the fixed version too.

In the markers, `HEAD` is your side. The other side is the server's, named by the long
id of the commit Git fetched. Try it in the playground: in its practice repository you added lee
as third in `scores.txt`, and Diego pushed kim as third on the same line. Run
`git pull`, then `cat scores.txt`:

```playground
same-line
```

```text
<<<<<<< HEAD
3. lee 150
=======
3. kim 200
>>>>>>> 66ed1fddb76240b31e7d96b630ce38bc7ec2b594
```

Here neither side is right on its own: kim has more points, so the file should end
with `3. kim 200` and then `4. lee 150`. That's normal. You solve a conflict by thinking
about what the file should say, not only by picking a side. From the terminal it takes
two steps: `git checkout --theirs scores.txt` keeps Diego's side, which already has kim
third, and `echo "4. lee 150" >> scores.txt` adds lee at the end. One `>` would replace
the whole file, and `>>` adds a line under the others. `cat scores.txt` shows the result.

---

## Mission: Both on the Board

Bring in Oliver's commit, keep both new players on the leaderboard, sorted by score,
and send the result to the server. The leaderboard must end:

```text
3. grace 990
4. margaret 905
5. alan 870
```

**Expected result**

The server's `leaderboard.txt` has all five players in that order, with no conflict
markers.
