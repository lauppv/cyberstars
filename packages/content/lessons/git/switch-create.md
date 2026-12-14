```message
Maya: You wrote the contact page, nice. Put it on a branch of its own, contact-page, and commit it there. "Add the contact page", please. Main stays as it is until we've looked at it.
```

Making a branch and switching to it usually go together, so `git switch` can do both
at once with `-c`, for "create":

```bash
git switch -c search
```

This makes `search` on the commit you are on and moves HEAD to it, in one step. Your
changes that are not committed come along with you, so you can start a branch even
after you began the work.

The commits you make now go on the new branch. `main` stays where it was.

Try it in the playground. In its practice repository you began a search box on the
home page, still on `main` and not committed:

```playground
started
```

```text
Switched to a new branch 'search'
```

That is what `git switch -c search` answers. `git status --short` still shows
` M home.html`: your change came along to the new branch.

```guess
{
  "command": "git switch -c contact-page",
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
          "subject": "Add the contact page"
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
        "main": "c1",
        "contact-page": "c2"
      },
      "head": "contact-page"
    },
    {
      "commits": [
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
        "main": "c1",
        "contact-page": "c1"
      },
      "head": "contact-page"
    },
    {
      "commits": [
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
        "main": "c1",
        "contact-page": "c1"
      },
      "head": "main"
    }
  ]
}
```

`git checkout -b search` is the older way to say the same thing.

---

## Mission: The Contact Page on Its Own Line

Make a branch `contact-page` and commit `contact.html` on it, with the message
`Add the contact page`. `main` must not move.

**Expected result**

HEAD is on `contact-page`, one commit ahead of `main`, and that commit holds
`contact.html`.
