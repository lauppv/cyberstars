```message
Maya: One more thing before your next commit. Last month someone wrote "stuff" and "fix" as messages and nobody could tell what changed. Please keep ours readable.
```

A commit message is a note to your team, and to yourself in six months, when you won't
remember why you changed something. `git log --oneline` shows only its first line,
called the **subject**. So the subject has to say what the commit does, on its own.

Teams all over the world follow the same few rules for it:

| Rule                                  | Good                            | Not like this                                                              |
| ------------------------------------- | ------------------------------- | -------------------------------------------------------------------------- |
| say what the commit does, as an order | `Add the about page`            | `Added the about page`, `Adding stuff`                                     |
| start with a capital letter           | `Fix the footer link`           | `fix the footer link`                                                      |
| keep it short: at most 50 characters  | `Sort the leaderboard by score` | `Sort the leaderboard so that the players with the most points come first` |
| no full stop at the end               | `Make the title bigger`         | `Make the title bigger.`                                                   |
| one change, one commit                | two commits, one per change     | `Fix footer and add margaret`                                              |

"As an order" sounds strange at first. Here is a trick: the subject should finish the
sentence _If applied, this commit will..._. "If applied, this commit will _Add the about
page_" works. "If applied, this commit will _Added the about page_" doesn't. So write
`Add`, `Fix`, `Remove`, `Make`, never `Added` or `Adding`.

Sometimes one line is not enough to explain why you made a change. Then leave an empty
line after the subject and write as much as you need. This longer part is called the
**body**. With `git commit -m`, a second `-m` gives the body:

```bash
git commit -m "Sort the leaderboard by score" -m "Players were listed in sign-up order."
```

---

## Mission: Two Clear Commits

You have two unrelated changes: a footer style in `style.css` and a new player in
`leaderboard.txt`. Commit them as two commits, one per file, each with a message that
follows the rules above.

**Expected result**

Two new commits, each changing one file, with subjects that say what they do as an
order, in more than one word, start with a capital letter, have at most 50 characters
and no full stop.
