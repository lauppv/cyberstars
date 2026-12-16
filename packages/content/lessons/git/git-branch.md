```message
Camille: I want to try a dark mode for the site, but it will take a week and main must keep working. Can you make a branch called dark-mode for it?
```

Until now, every commit went on one line, `main`. But a real team works on many things
at once: a new page, a bug fix, an experiment. If they all went on `main`, a half-done
experiment would get in the way of an urgent fix. So each piece of work gets its own
line of history, a **branch**, like the branches of a tree growing from the same trunk.

You already know from the `.git` lesson what a branch really is: just a name that sits
on a commit. `main` is a branch too. That is why making one is instant and costs
nothing: Git only writes a new label.

```bash
git branch search
```

This makes a branch called `search` on the commit you are on. You stay where you were:
it only makes the label. To list the branches, run `git branch` with no name. The one
you are on has a `*` in front of it:

```bash
git branch
```

```text
* main
  search
```

Try both in the playground, on the practice repository:

```playground
history
```

Nothing changed in your files: a branch is only a name. Here is what happened in the
history. The new name sits next to `main`, on the same commit:

```repo
{
  "steps": [
    {
      "caption": "Only main, with HEAD on it.",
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
        "main": "c1"
      },
      "head": "main"
    },
    {
      "caption": "A new label on the same commit. HEAD is still on main.",
      "command": "git branch search",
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
        "search": "c1"
      },
      "head": "main"
    }
  ]
}
```

Branch names are short and say what the work is: `search`, `fix-login`, `new-footer`.
Use dashes between the words, never spaces.

---

## Mission: A Line for Dark Mode

Make a branch called `dark-mode` on the commit you are on now. Stay on `main`.

**Expected result**

`git branch` lists `dark-mode` and `main`, with the `*` on `main`.
