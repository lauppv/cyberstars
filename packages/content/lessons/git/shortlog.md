```message
Maya: For the team meeting: how many commits has each of us made? Most first.
```

**git shortlog** groups the history by author, so you see who made which commits. With
`-s` (for "summary") it gives only how many commits each person made, and with `-n`
(for "numbered") it puts the most first:

```bash
git shortlog -sn HEAD
```

Why the `HEAD` at the end? It says where to start counting. Without it,
`git shortlog` waits for the output of `git log` to be sent into it. Here nothing is
sent, so it prints nothing. So always give it `HEAD`, or the name of a branch.

Without `-s`, it lists each person's messages under their name: a quick summary when
you write release notes. The other filters work too: `git shortlog -sn --since=2026-03-14
HEAD` counts only the last few days.

A word of care: the number of commits says little about how much work someone did.
Small, clear commits are a good habit, so a careful person can have many. Read the
numbers as a picture of the history, not as a score.

---

## Mission: Commits per Person

Show how many commits each person made, the most first.

**Expected result**

One line per person with their number of commits, the most first.
