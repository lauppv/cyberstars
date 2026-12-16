```message
Diego: My experiments branch is a mess of colour tests, but one commit in there is real: margaret on the leaderboard. Can you take just that one into main?
```

Sometimes you want one commit from a branch, not the whole branch. Like picking one
cherry from the tree instead of taking the whole branch with it. **git cherry-pick**
copies a single commit onto the branch you are on:

```bash
git cherry-pick a964b71
```

Git takes the change that commit made and makes a new commit with it, with the same
message and author, on top of where you are. The original stays on its own branch.

To find the commit's id, list the other branch's commits: `git log` takes a branch name.

```bash
git log --oneline tests
```

Try it in the playground. In its practice repository, Diego's branch `tests` holds
two colour tests and one real commit:

```playground
tests-branch
```

```text
eb8b3e9 Try a blue heading
a964b71 Add kim to the scores
3f2dd18 Try a red heading
```

On `main`, `git cherry-pick a964b71` answers with the copy, its new id and Diego as
its author. Then look at both branches:

```bash
git log --oneline --graph --all --decorate -5
```

```text
* 4f4da44 (HEAD -> main) Add kim to the scores
| * eb8b3e9 (tests) Try a blue heading
| * a964b71 Add kim to the scores
| * 3f2dd18 Try a red heading
|/
* 017afad Add a lesson about loops
```

`Add kim to the scores` is there twice now: the original on `tests`, which kept all three
of its commits, and the copy on `main`.

The copy gets a new id: same change, but a different parent, so a different id. A
cherry-pick can have a conflict too. You solve it as always, and finish with
`git cherry-pick --continue`.

---

## Mission: Just That One

Bring Diego's commit `Add margaret to the leaderboard` into `main`, and nothing else
from `experiments`.

**Expected result**

`main` has that one new commit on top, and `style.css` on main has none of the theme
tests.
