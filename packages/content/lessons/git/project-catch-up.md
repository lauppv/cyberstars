```message
Camille: I pushed a smaller footer while you were working. Can you bring your branch up to date before you ship? A straight line, like Maya likes it.
```

While you built the feature, the team kept pushing. Before you ship, your branch has to
start from the newest `main`, so you can test your work together with theirs.

You know both halves already:

- `git fetch` downloads the team's new commits into `origin/main`;
- `git rebase` moves your branch on top of a newer commit.

You can rebase straight onto `origin/main`, without touching your own `main` at all:

```bash
git fetch
git rebase origin/main
```

```repo
{
  "steps": [
    {
      "caption": "Your two commits start from Add a lesson about loops. Sofia's commit is new on the server.",
      "command": "git fetch",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Fix the heading colour"
        },
        {
          "id": "s2",
          "parents": [
            "s1"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a lesson about loops"
        }
      ],
      "branches": {
        "main": "c1",
        "lists": "s2"
      },
      "head": "lists",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "caption": "Your commits are made again on top of Sofia's. One straight line.",
      "command": "git rebase origin/main",
      "commits": [
        {
          "id": "s4",
          "parents": [
            "s3"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "s3",
          "parents": [
            "c3"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Fix the heading colour"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a lesson about loops"
        }
      ],
      "branches": {
        "main": "c1",
        "lists": "s4"
      },
      "head": "lists",
      "remotes": {
        "origin/main": "c3"
      }
    }
  ]
}
```

Try it in the playground. In its practice repository your branch `lists` has two
commits, and Sofia pushed a fix to `main` since:

```playground
behind-lists
```

```text
From /home/student/server/practice
   017afad..21320f5  main       -> origin/main
```

That is `git fetch`. Then `git rebase origin/main` answers
`Successfully rebased and updated refs/heads/lists.`

Your branch isn't on the server yet, so rebasing it is safe: nobody else has these
commits.

---

## Mission: Catch Up

Bring in Camille's commit, and move `streak` on top of the server's newest `main`,
without a merge commit.

**Expected result**

`git log --oneline --graph --all` shows your two streak commits right on top of
`Make the footer smaller`, in one straight line.
