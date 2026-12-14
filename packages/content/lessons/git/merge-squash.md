```message
Maya: Your quiz branch works, but "js" and "remove console.log oops" don't belong in main's history. Bring the quiz into main as one clean commit, "Add the daily quiz".
```

A merge brings in every commit of a branch, the ones with good messages and the ones
with bad messages. Sometimes you'd rather have the branch's work arrive as one tidy
commit. **git merge --squash** does that. To squash means to press things flat: it takes
everything the branch changed, stages it, and lets you commit it as one new commit.

```bash
git merge --squash lists
git commit -m "Add a lesson about lists"
```

```repo
{
  "steps": [
    {
      "caption": "Your lists branch has three messy commits on top of main.",
      "commits": [
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "typo oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "more"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "wip"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c1",
        "lists": "q3"
      },
      "head": "main"
    },
    {
      "caption": "Squash stages what the three changed, and one commit takes it all. lists keeps its own commits.",
      "command": "git commit -m \"Add a lesson about lists\"",
      "commits": [
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "typo oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "more"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "wip"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "s1",
        "lists": "q3"
      },
      "head": "main"
    }
  ]
}
```

Try it in the playground. In its practice repository, your branch `lists` holds a new
lesson in three commits called "wip", "more" and "typo oops". On `main`, run
`git merge --squash lists`:

```playground
messy-branch
```

```text
Updating 017afad..906b095
Fast-forward
Squash commit -- not updating HEAD
 lessons/lists.md | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 lessons/lists.md
```

"not updating HEAD" means no commit was made yet: the lesson waits in the staging area.
Your `git commit` makes it one commit, and `git log --oneline -2` shows it on top of
`main`.

Many teams merge this way: one feature, one commit on `main`. There is a price, though.
Git no longer sees the branch as merged, because none of its own commits are on `main`.
So when you later delete the branch with `git branch -d lists`, Git refuses, to protect
work it thinks is unmerged. Once you are sure, `-D` deletes it anyway. You'll learn more
about deleting branches in the next lesson.

---

## Mission: One Clean Commit

Bring everything from `quiz` into `main` as a single commit with the message
`Add the daily quiz`, without a merge commit.

**Expected result**

`main` has one new commit on top of Sofia's, holding the quiz page and its script, and
no merge commit.
