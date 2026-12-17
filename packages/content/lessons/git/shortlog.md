```message
Maya: Two questions for the team meeting. Who made the most commits since 12 March? And who has changed file3 the most, ever?
```

**git shortlog** groups the history by author, so you see who made which commits. With
`-s` (for "summary") it gives only how many commits each person made, and with `-n`
(for "numbered") it puts the most first:

Try it in the playground, on the practice repository:

```playground
moved
```

```bash
git shortlog -sn HEAD
```

```text
     4	Diego Herrera
     2	Camille Laurent
     2	Lukas Weber
     2	Oliver Bennett
     2	Sofia Rossi
```

People with the same number come in the order of their names.

Why the `HEAD` at the end? It says where to start counting. Without it,
`git shortlog` waits for the output of `git log` to be sent into it. Here nothing is
sent, so it prints nothing. So always give it `HEAD`, or the name of a branch.

Without `-s`, it lists each person's messages under their name: a quick summary when
you write release notes. The other filters work too: `git shortlog -sn --since=2026-02-10
HEAD` counts only the commits from 10 February on.

A word of care: the number of commits says little about how much work someone did.
Small, clear commits are a good habit, so a careful person can have many. Read the
numbers as a picture of the history, not as a score.

---

## Mission: Two Rankings

Show how many commits each person made since 12 March 2026, the most first. Then show the same ranking for the commits that changed `file3`.

**Expected result**

Two rankings, one line per person with a number, the most first.
