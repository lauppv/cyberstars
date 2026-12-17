```message
Diego: I put links in one of the files, on a branch of mine. Can you have a look before I merge it? I forgot what I called the branch... Camille has one that looks like it, careful.
```

To work on a branch, or just to look at it, you **switch** to it. Try it in the
playground: in its practice repository, Sofia added `note4` on a branch called
`add-note4`:

```playground
search-branch
```

```bash
git switch add-note4
```

```text
Switched to branch 'add-note4'
```

Two things happen. HEAD moves to that branch: `git status` now starts with
`On branch add-note4`. And Git changes the files in your folder to match the branch's
newest commit. A file the branch changed now looks the way the branch has it. Switch
back, and it looks the way `main` has it again. In the playground, `ls` on `add-note4`
lists Sofia's `note4` too, and after `git switch main` it is gone. It's like having one
desk where Git swaps the papers for you.

That is why Git asks you to commit, or put aside, your changes before switching: they
could be overwritten. With a clean `git status`, switching is always safe.

```repo
{
  "steps": [
    {
      "caption": "HEAD is on main. Sofia's commit is on add-note4, one step ahead.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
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
        "add-note4": "c2"
      },
      "head": "main"
    },
    {
      "caption": "HEAD moves to add-note4, and the folder now has Sofia's files.",
      "command": "git switch add-note4",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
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
        "add-note4": "c2"
      },
      "head": "add-note4"
    }
  ]
}
```

In older guides you'll see `git checkout add-note4`. It does the same, but `checkout` does
many other things too. `git switch` does only this, so it is harder to get wrong.

---

## Mission: Diego's Links

Find Diego's branch, switch to it and print the file with his links. Then come back to `main`.

**Expected result**

You printed Diego's links from his branch, and HEAD is back on `main`.
