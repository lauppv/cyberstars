```message
Lukas: Next hook: hooks/commit-msg already refuses "wip" as a message. Can you add one more rule to it? A first line over 50 characters gets refused, with the message Subject over 50 characters. Commit it, then commit the leaderboard change to try it.
```

The `commit-msg` hook runs once the message is written, just before the commit is made.
Git gives it one argument, `$1`: the path of a file that holds the message. Lukas's rule
reads the first line of that file:

```bash
#!/bin/bash
# Lukas: refuses a commit whose message is "wip"
# $1 is the file that holds the message
if [ "$(head -n 1 "$1")" = "wip" ]; then
  echo "Please describe the change, not wip"
  exit 1
fi
```

`head -n 1 "$1"` prints the first line of the message file, and `$( ... )` puts what it
prints into the comparison. If that first line is exactly `wip`, the hook refuses the
commit.

Try a hook like Lukas's in the playground. Its practice repository has a
`hooks/commit-msg` that refuses the message `fix`, and the hooks are on. `scores.txt`
has a change: run `git commit -am fix`, and the hook answers
`Say what you fixed, please` and stops the commit. `git commit -am "Add kim to the scores"`
goes through.

```playground
fix-hook
```

Your rule needs three more pieces of bash:

| Piece                       | Gives                            |
| --------------------------- | -------------------------------- |
| `subject=$(head -n 1 "$1")` | the first line, in a variable    |
| `${#subject}`               | its length in characters         |
| `[ "$n" -gt 50 ]`           | true when `n` is greater than 50 |

(`-gt` is short for "greater than".) Add your rule at the end of `hooks/commit-msg` from
the terminal: `echo '...' >> hooks/commit-msg` adds one line, and the rule can fit on one
line, with `;` between its commands, like
`if [ ... ]; then echo "..."; exit 1; fi`. The single quotes keep `$1` and `$subject` as
they are, for the hook to read. `cat hooks/commit-msg` shows the result. The hooks are
already turned on here, so your next commit runs it: commit the hook itself first, with
a short message, and the rule checks its own commit.

---

## Mission: A Rule for Long Subjects

Add to `hooks/commit-msg` a rule that refuses a message whose first line is longer than
50 characters, printing `Subject over 50 characters`, and commit it. Then show it works:
try committing the change in `leaderboard.txt` with a subject over 50 characters, and
then commit it with a short one.

**Expected result**

Your hook refused the long subject with `Subject over 50 characters`, and the newest
commit has the leaderboard change with a subject of at most 50 characters.
