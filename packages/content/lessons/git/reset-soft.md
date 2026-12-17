```message
Maya: Small thing: your last commit does two things at once, the new file4 and the fix in file1. Can you split it in two? It's only on your computer, so it's fine to redo it.
```

`git revert` fixes a commit by adding a new commit on top. That is the safe way when
the team already has the commit. But a commit that is **only on your computer** is
different: nobody else has seen it yet. You can really take it back, as if you had
never made it. For that, Git has **git reset**.

Think of the history as a pile of diary pages, the newest on top. `git reset` takes
pages off the top of the pile. With `--soft`, nothing written on those pages is lost:
all their changes go back into the staging area, ready for a new commit.

```bash
git reset --soft HEAD~1
```

You met `HEAD~1` in the `git show` lesson: it means "one commit before where I am
now". So the command says: "move `main` back by one commit, and keep the changes".

After it, two things are true:

- the last commit is gone from the history, and `main` sits on the commit before it;
- every change from that commit is in the staging area.

Try it in the playground. In its practice repository, your last commit, "Add note4
and change note1", does two things at once. Take it back with
`git reset --soft HEAD~1`, then run `git status`:

```playground
two-in-one
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   note1
	new file:   note4
```

Both changes wait in the box, and `git log --oneline -1` shows
`2580377 Change note2` on top again.

```guess
{
  "command": "git reset --soft HEAD~1",
  "answer": 0,
  "why": "main goes back one commit. The changes of the commit it left are not lost: they wait in the staging area.",
  "choices": [
    {
      "commits": [
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c1"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4 and fix file1"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c0"
      },
      "head": "main"
    }
  ]
}
```

Now you can make the commits again, the way you want them: as one commit or as
several. Careful: `git commit` takes everything that is staged. To commit only one of
the files, first take the other one out of the staging area with
`git restore --staged`, as you learned a few lessons ago. Then `git add` it back for
the next commit.

### Only before you share

Why only on your own commits? Imagine Diego already has your commit on his computer.
If you take it out of your history, his history and yours no longer match, and putting
them back together becomes a mess. So remember:

- a commit only you have: `git reset` is fine;
- a commit the team already has: use `git revert`.

---

## Mission: One Idea, One Commit

Take back your last commit and make it again as two commits, in this order:

1. `file4`, with the message `Add file4`;
2. the fix in `file1`, with the message `Fix file1`.

**Expected result**

The two newest commits are yours, each with one file, and the old commit is gone
from the history.
