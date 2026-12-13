```message
Diego: You stashed two things last week, right? The footer links are ready now, can you bring those back? Leave the menu stashed, it's still a mess.
```

You can stash more than once. Each stash goes on top of a pile, and **git stash
list** shows the pile, newest first:

```bash
git stash list
```

```text
stash@{0}: WIP on main: 5314f7f Add a footer
stash@{1}: WIP on main: 5314f7f Add a footer
```

"WIP on main" says nothing about what is inside. Give each stash a message when you
make it, and the list tells them apart:

```bash
git stash push -m "new search box"
```

`stash@{0}` is the newest, `stash@{1}` the one before. Give the name to the stash
commands to choose one:

| Command                       | What it does                           |
| ----------------------------- | -------------------------------------- |
| `git stash show -p stash@{1}` | shows what is in it                    |
| `git stash apply stash@{1}`   | puts it back, and keeps it on the pile |
| `git stash pop stash@{1}`     | puts it back and takes it off the pile |
| `git stash drop stash@{1}`    | throws it away                         |

The numbers move: after `stash@{0}` leaves, the one below becomes `stash@{0}`.
Run `git stash list` again before the next command.

---

## Mission: Only the Footer

Bring back the footer links into your folder, and take them off the stash pile. The
menu must stay stashed.

**Expected result**

`index.html` has the footer links, and `git stash list` shows only the menu.
