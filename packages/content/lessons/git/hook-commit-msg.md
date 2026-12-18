```message
Lukas: I added a rule to hooks/commit-msg: a first line over 50 characters gets refused. But your last commit got through with a long subject. Can you find out why, and fix it?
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

Lukas's new rule sits in the same file, under the first one. You don't have to write
rules like it, only read them:

```bash
# Lukas: refuses a first line over 50 characters
subject=$(head -n 1 "$1")
if [ "${#subject}" -gt 50 ]; then
  echo "Subject over 50 characters"
  exit 1
fi
```

| Piece                       | Gives                            |
| --------------------------- | -------------------------------- |
| `subject=$(head -n 1 "$1")` | the first line, in a variable    |
| `${#subject}`               | its length in characters         |
| `[ "$n" -gt 50 ]`           | true when `n` is greater than 50 |

(`-gt` is short for "greater than".) If the first line is longer than 50 characters, the
hook prints its message and refuses the commit.

---

## Mission: The Rule That Didn't Run

Find out why the hook didn't stop your last commit, turn it on, and give that commit a
subject of at most 50 characters, without adding a new commit.

**Expected result**

The team's hooks are on, and your last commit keeps its leaderboard change, now with a
subject of at most 50 characters, right on top of Lukas's.
