```message
Maya: Your quiz branch works, but "js" and "remove console.log oops" don't belong in main's history. Bring the quiz into main as one clean commit, "Add the daily quiz".
```

A merge brings in every commit of a branch, good messages and bad. **git merge
--squash** brings in the branch's **changes** only: it stages everything the branch
changed, and lets you commit it as one new commit.

```bash
git merge --squash quiz
git commit -m "Add the daily quiz"
```

```repo
{
  "steps": [
    {
      "caption": "Your quiz branch has three messy commits. main moved on with Sofia's lesson.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "remove console.log oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "js"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "quiz page"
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
        "main": "c2",
        "quiz": "q3"
      },
      "head": "main"
    },
    {
      "caption": "Squash stages what the three changed, and one commit takes it all. quiz keeps its own commits.",
      "command": "git commit -m \"Add the daily quiz\"",
      "commits": [
        {
          "id": "s1",
          "parents": [
            "c2"
          ],
          "subject": "Add the daily quiz"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "remove console.log oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "js"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "quiz page"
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
        "main": "s1",
        "quiz": "q3"
      },
      "head": "main"
    }
  ]
}
```

Many teams merge this way: one feature, one commit on `main`. The price is that Git no
longer sees the branch as merged, so `git branch -d quiz` refuses and you delete it with
`-D` once you are sure.

---

## Mission: One Clean Commit

Bring everything from `quiz` into `main` as a single commit with the message
`Add the daily quiz`, without a merge commit.

**Expected result**

`main` has one new commit on top of Sofia's, holding the quiz page and its script, and
no merge commit.
