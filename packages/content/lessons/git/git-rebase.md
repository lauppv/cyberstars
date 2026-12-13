```message
Oliver: Your search branch started before Sofia's and Camille's commits. Before I review it, can you move it on top of today's main? No merge commit, please.
```

`git pull --rebase` moves your commits on top of the server's. **git rebase** does the
same with any branch: it takes the commits of your branch since it split, and makes
them again, one by one, on top of the branch you name.

```bash
git switch search
git rebase main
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

The result reads as if you had started your work today: one straight line, easy to
review and to merge as a fast-forward.

### Merge or rebase?

Both bring two lines of work together. A merge keeps what really happened, with a
merge commit. A rebase rewrites your commits into a straight line. Teams choose
one style; many rebase their own branches before merging them.

The rule from before still holds: rebase only commits nobody else has. A branch
others work on too is merged, not rebased.

---

## Mission: On Top of Main

Move your `search` branch on top of the newest `main`, without a merge commit.

**Expected result**

`git log --oneline --graph --all` shows your two search commits right on top of
`Style the footer`, in one straight line.
