```message
Maya: For the team meeting: how many commits has each of us made? Most first.
```

**git shortlog** groups the history by author. With `-s` it gives only how many
commits each made, and `-n` puts the most first:

```bash
git shortlog -sn HEAD
```

Give it the branch or commit to count from, here `HEAD`. Without one, `git shortlog`
reads a log from its input instead, and in this terminal that input is empty, so it
prints nothing.

Without `-s` it lists each person's commit messages under their name, a quick summary
for release notes. And the other filters work: `git shortlog -sn --since=2026-03-14
HEAD` counts only the last days.

The number of commits says little about how much work someone did. Small, clear commits
are a good thing, so read it as a picture of the history, not a score.

---

## Mission: Commits per Person

Show how many commits each person made, the most first.

**Expected result**

One line per person with their number of commits, the most first.
