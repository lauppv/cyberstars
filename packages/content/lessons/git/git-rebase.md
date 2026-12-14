```message
Oliver: Your search branch started before Sofia's and Camille's commits. Before I review it, can you move it on top of today's main? No merge commit, please.
```

You know that `git pull --rebase` moves your commits on top of the server's.
**git rebase** does the same with any branch. It takes the commits your branch made
since it split off, and makes them again, one by one, on top of the branch you name. To
rebase means to give something a new base, a new starting point.

```bash
git switch lists
git rebase main
```

Try it in the playground. In its practice repository you are on `lists`, which started
before Sofia's and Diego's newest commits on `main`. `git rebase main` answers
`Successfully rebased and updated refs/heads/lists.`, and
`git log --oneline --graph --all -4` then draws one straight line, your lesson on top:

```playground
behind-branch
```

```guess
{
  "command": "git rebase main",
  "answer": 1,
  "why": "Rebase makes your two commits again on top of main's newest commit. main does not move, and no merge commit is made.",
  "choices": [
    {
      "commits": [
        {
          "id": "m1",
          "parents": [
            "s2",
            "c3"
          ],
          "subject": "Merge branch 'main' into search"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Style the footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "s2",
          "parents": [
            "s1"
          ],
          "subject": "Link the search page"
        },
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add a search page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c3",
        "search": "m1"
      },
      "head": "search"
    },
    {
      "commits": [
        {
          "id": "s4",
          "parents": [
            "s3"
          ],
          "subject": "Link the search page"
        },
        {
          "id": "s3",
          "parents": [
            "c3"
          ],
          "subject": "Add a search page"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Style the footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c3",
        "search": "s4"
      },
      "head": "search"
    },
    {
      "commits": [
        {
          "id": "s4",
          "parents": [
            "s3"
          ],
          "subject": "Link the search page"
        },
        {
          "id": "s3",
          "parents": [
            "c3"
          ],
          "subject": "Add a search page"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Style the footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "s4",
        "search": "s4"
      },
      "head": "search"
    }
  ]
}
```

The result reads as if you had started your work today, from the newest `main`: one
straight line, easy to review, and easy to merge later as a fast-forward.

### Merge or rebase?

Both bring two lines of work together. A merge keeps what really happened, with a merge
commit where the lines join. A rebase rewrites your commits into one straight line, as
if the lines had never split. Teams pick one style. Many rebase their own branches
before merging them.

The rule from before still holds: rebase only commits nobody else has. A branch other
people work on too is merged, never rebased.

---

## Mission: On Top of Main

Move your `search` branch on top of the newest `main`, without a merge commit.

**Expected result**

`git log --oneline --graph --all` shows your two search commits right on top of
`Style the footer`, in one straight line.
