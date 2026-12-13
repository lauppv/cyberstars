```message
Diego: I put links in the footer, on my branch new-footer. Can you have a look before I merge it?
```

To work on a branch, or just to look at it, you **switch** to it:

```bash
git switch search
```

```text
Switched to branch 'search'
```

Two things happen. HEAD moves to that branch: in the panel, `HEAD →` jumps to the
`search` label. And Git changes the files in your folder to match the branch's newest
commit. A file the branch changed now looks the way the branch has it. Switch back, and
it looks the way `main` has it again. It's like having one desk where Git swaps the
papers for you.

That is why Git asks you to commit, or put aside, your changes before switching: they
could be overwritten. With a clean `git status`, switching is always safe.

```repo
{
  "steps": [
    {
      "caption": "HEAD is on main. Diego's commit is on new-footer, one step ahead.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add links to the footer"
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
        "new-footer": "c2"
      },
      "head": "main"
    },
    {
      "caption": "HEAD moves to new-footer, and the folder now has Diego's files.",
      "command": "git switch new-footer",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add links to the footer"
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
        "new-footer": "c2"
      },
      "head": "new-footer"
    }
  ]
}
```

In older guides you'll see `git checkout search`. It does the same, but `checkout` does
many other things too. `git switch` does only this, so it is harder to get wrong.

---

## Mission: Diego's Footer

Switch to Diego's branch `new-footer` and look at his footer in `index.html`.

**Expected result**

HEAD is on `new-footer`, and the footer you printed has the links to the about and
contact pages.
