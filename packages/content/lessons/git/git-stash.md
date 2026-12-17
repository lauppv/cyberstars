```message
Maya: Urgent! The README on the home page says "Lern to code". Can you fix it right now, in its own commit? "Fix a typo in the README".
You: I'm in the middle of the new menu in index.html...
Maya: Put it aside, fix the typo, then pick it up again. Don't commit a half-done menu.
```

Imagine you are cooking and someone rings the doorbell. You don't throw the food away,
and you don't serve it half cooked. You put the pan aside, open the door, and then go
back to cooking.

**git stash** does the same with your work. Sometimes you are in the middle of
something that is not ready to commit, and you need a clean folder for a few minutes,
for an urgent fix for example. `git stash` puts your changes aside:

Try it in the playground. In its practice repository, a search box on the home page is
half done:

```playground
half-done
```

```bash
git stash
```

```text
Saved working directory and index state WIP on main: 017afad Add a lesson about loops
```

Let's read Git's answer:

- "working directory" is Git's long name for your work folder, and "index" is an
  older name for the staging area. So Git saved what was in both;
- `WIP` stands for "work in progress": work that is not finished yet;
- `on main: 017afad Add a lesson about loops` says where you were: on `main`, on top of the commit
  `017afad`.

Your changes leave the folder and go to a safe place, the **stash**. The folder is
clean again, exactly as in the last commit: `git status` says `nothing to commit,
working tree clean`. To see what you put aside, run `git stash list`:

```text
stash@{0}: WIP on main: 017afad Add a lesson about loops
```

Now do what you need to do. When you are done, bring your work back:

```bash
git stash pop
```

`pop` puts the changes back in the folder and takes them out of the stash. `git status`
shows `modified:   home.html` again, and `git stash list` prints nothing.

```places
{
  "steps": [
    {
      "caption": "A half-done search box is in the folder. An urgent fix needs a clean start.",
      "folder": [
        "home.html"
      ],
      "staged": [],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "git stash puts the search box aside. The folder is clean.",
      "command": "git stash",
      "folder": [],
      "staged": [],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "You make the fix and commit it on its own.",
      "command": "git commit -am \"Fix the scores\"",
      "folder": [],
      "staged": [],
      "history": [
        "Fix the scores",
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "git stash pop brings the search box back, on top of the new commit.",
      "command": "git stash pop",
      "folder": [
        "home.html"
      ],
      "staged": [],
      "history": [
        "Fix the scores",
        "Add a lesson about loops"
      ]
    }
  ]
}
```

One more thing: `git stash` only takes changes to files that Git already tracks. A new
file that Git has never saved stays in the folder. Add `-u` to put those aside too:
`git stash -u`. You'll practise it a little later.

---

## Mission: Hold That Thought

Put your menu work aside, fix `Lern` to `Learn` in `README.md` and commit only that
fix, with the message `Fix a typo in the README`. Then bring your menu work back.

`README.md` is one line long, so write it again with `echo`, as in a merge conflict.

**Expected result**

The newest commit fixes the README and nothing else, and your menu is back in
`index.html`, not committed.
