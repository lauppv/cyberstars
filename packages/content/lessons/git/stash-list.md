```message
Diego: You stashed two things last week, right? The footer links are ready now, can you bring those back? Leave the menu stashed, it's still a mess.
```

You can stash more than once. Each stash goes on top of a pile, like plates in a
cupboard: the newest is on top. **git stash list** shows the pile, newest first. Try it in the
playground, where the practice repository has two stashes, a search box and new
colours:

```bash
git stash list
```

```playground
two-stashes
```

```text
stash@{0}: WIP on main: 017afad Add a lesson about loops
stash@{1}: WIP on main: 017afad Add a lesson about loops
```

`stash@{0}` is the newest stash, and `stash@{1}` the one before it. The number in the
curly brackets is its place in the pile, counted from the top, starting at 0.

But look: both say "WIP on main", which tells you nothing about what is inside. So give
each stash a message when you make it, and the list tells them apart:

```bash
git stash push -m "new search box"
```

To choose one stash, give its name to the stash commands:

| Command                       | What it does                           |
| ----------------------------- | -------------------------------------- |
| `git stash show -p stash@{1}` | shows what is in it                    |
| `git stash apply stash@{1}`   | puts it back, and keeps it on the pile |
| `git stash pop stash@{1}`     | puts it back and takes it off the pile |
| `git stash drop stash@{1}`    | throws it away                         |

Careful, the numbers move: once `stash@{0}` leaves the pile, the one below it becomes
`stash@{0}`. So run `git stash list` again before the next command.

---

## Mission: Only the Footer

Bring back the footer links into your folder, and take them off the stash pile. The
menu must stay stashed.

**Expected result**

`index.html` has the footer links, and `git stash list` shows only the menu.
