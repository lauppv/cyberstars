```message
Lukas: Next hook: hooks/commit-msg already refuses "wip" as a message. Can you add one more rule to it? A first line over 50 characters gets refused, with the message Subject over 50 characters. Commit it, then commit the leaderboard change to try it.
```

`commit-msg` runs once the message is written, before the commit is made. Git gives it
one argument, `$1`: the path of a file holding the message. Lukas's rule reads its first
line:

```bash
#!/bin/bash
# Lukas: refuses a commit whose message is "wip"
# $1 is the file that holds the message
if [ "$(head -n 1 "$1")" = "wip" ]; then
  echo "Please describe the change, not wip"
  exit 1
fi
```

The pieces you need for a length rule, in bash:

| Piece                       | Gives                            |
| --------------------------- | -------------------------------- |
| `subject=$(head -n 1 "$1")` | the first line, in a variable    |
| `${#subject}`               | its length in characters         |
| `[ "$n" -gt 50 ]`           | true when `n` is greater than 50 |

Edit `hooks/commit-msg` in the file panel. The hooks are already on here, so your next
commit runs it: commit the hook itself first, with a short message, and the rule checks
its own commit.

---

## Mission: A Rule for Long Subjects

Add to `hooks/commit-msg` a rule that refuses a message whose first line is longer than
50 characters, printing `Subject over 50 characters`, and commit it. Then show it works:
try committing the change in `leaderboard.txt` with a subject over 50 characters, and
then commit it with a short one.

**Expected result**

Your hook refused the long subject with `Subject over 50 characters`, and the newest
commit has the leaderboard change with a subject of at most 50 characters.
