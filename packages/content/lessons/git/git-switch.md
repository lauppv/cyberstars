```message
Diego: I put links in the footer, on my branch new-footer. Can you have a look before I merge it?
```

To work on a branch, or just to look at it, you **switch** to it. Try it in the
playground: in its practice repository, Sofia put a search box on the home page, on a
branch called `search`:

```playground
search-branch
```

```bash
git switch search
```

```text
Switched to branch 'search'
```

Two things happen. HEAD moves to that branch: `search` is now the name next to
the word Files, above the terminal. And Git changes the files in your folder to match the branch's newest
commit. A file the branch changed now looks the way the branch has it. Switch back, and
it looks the way `main` has it again. In the playground, `cat home.html` on `search`
shows Sofia's `<input placeholder="Search">`, and after `git switch main` it is gone.
It's like having one desk where Git swaps the papers for you.

That is why Git asks you to commit, or put aside, your changes before switching: they
could be overwritten. With a clean `git status`, switching is always safe.

```repo
{
  "steps": [
    {
      "caption": "HEAD is on main. Sofia's commit is on search, one step ahead.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a search box"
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
        "search": "c2"
      },
      "head": "main"
    },
    {
      "caption": "HEAD moves to search, and the folder now has Sofia's files.",
      "command": "git switch search",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a search box"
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
        "search": "c2"
      },
      "head": "search"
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
