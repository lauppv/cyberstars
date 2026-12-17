```message
Maya: You made file4, nice. Put it on a branch of its own, add-file4, and commit it there. "Add file4", please. Main stays as it is until we've looked at it.
```

Making a branch and switching to it usually go together, so `git switch` can do both
at once with `-c`, for "create":

```bash
git switch -c edit-note1
```

This makes `edit-note1` on the commit you are on and moves HEAD to it, in one step. Your
changes that are not committed come along with you, so you can start a branch even
after you began the work.

The commits you make now go on the new branch. `main` stays where it was.

Try it in the playground. In its practice repository you began a change to `note1`,
still on `main` and not committed:

```playground
started
```

```text
Switched to a new branch 'edit-note1'
```

That is what `git switch -c edit-note1` answers. `git status --short` still shows
` M note1`: your change came along to the new branch.

```guess
{
  "command": "git switch -c add-file4",
  "answer": 1,
  "why": "A new branch starts on the commit you are on, and -c also moves HEAD onto it. No commit is made yet.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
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
        "main": "c1",
        "add-file4": "c2"
      },
      "head": "add-file4"
    },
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
        "main": "c1",
        "add-file4": "c1"
      },
      "head": "add-file4"
    },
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
        "main": "c1",
        "add-file4": "c1"
      },
      "head": "main"
    }
  ]
}
```

`git checkout -b edit-note1` is the older way to say the same thing.

---

## Mission: file4 on Its Own Line

Make a branch `add-file4` and commit `file4` on it, with the message
`Add file4`. `main` must not move.

**Expected result**

HEAD is on `add-file4`, one commit ahead of `main`, and that commit holds
`file4`.
