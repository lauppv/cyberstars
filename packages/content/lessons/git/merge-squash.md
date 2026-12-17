```message
Maya: Your new-files branch works, but commits like "more" and "remove debug oops" don't belong in main's history. Bring it into main as one clean commit, with a message that says what it does.
```

A merge brings in every commit of a branch, the ones with good messages and the ones
with bad messages. Sometimes you'd rather have the branch's work arrive as one tidy
commit. **git merge --squash** does that. To squash means to press things flat: it takes
everything the branch changed, stages it, and lets you commit it as one new commit.

```bash
git merge --squash add-note4
git commit -m "Add note4"
```

```repo
{
  "steps": [
    {
      "caption": "Your add-note4 branch has three messy commits on top of main.",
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
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "c1",
        "add-note4": "q3"
      },
      "head": "main"
    },
    {
      "caption": "Squash stages what the three changed, and one commit takes it all. add-note4 keeps its own commits.",
      "command": "git commit -m \"Add note4\"",
      "commits": [
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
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
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "s1",
        "add-note4": "q3"
      },
      "head": "main"
    }
  ]
}
```

Try it in the playground. In its practice repository, your branch `add-note4` holds a new
note in three commits called "wip", "more" and "typo oops". On `main`, run
`git merge --squash add-note4`:

```playground
messy-branch
```

```text
Updating 2580377..f71c1a1
Fast-forward
Squash commit -- not updating HEAD
 note4 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 note4
```

"not updating HEAD" means no commit was made yet: `note4` waits in the staging area.
Your `git commit` makes it one commit, and `git log --oneline -2` shows it on top of
`main`.

Many teams merge this way: one feature, one commit on `main`. There is a price, though.
Git no longer sees the branch as merged, because none of its own commits are on `main`.
So when you later delete the branch with `git branch -d add-note4`, Git refuses, to protect
work it thinks is unmerged. Once you are sure, `-D` deletes it anyway. You'll learn more
about deleting branches in the next lesson.

---

## Mission: One Clean Commit

Bring everything from `new-files` into `main` as a single commit with a good message, without a merge commit.

**Expected result**

`main` has one new commit on top of Sofia's, holding `file4` and `file5`, without the debug line, and no merge commit.
