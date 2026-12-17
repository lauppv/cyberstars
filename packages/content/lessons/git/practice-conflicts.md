```message
Camille: My branch camille-edits clashes with Diego's work on main, in two files.
Maya: Decided in the meeting: for each file, whoever changed it last wins. Can you merge it like that?
```

A merge can have conflicts in several files at once. Git stops and lists every one of
them. In the playground's practice repository, Camille's `new-look` branch and Diego's
work on `main` changed the same lines of two files. On `main`, run
`git merge new-look`:

```playground
two-files
```

```text
Auto-merging note1
CONFLICT (content): Merge conflict in note1
Auto-merging note2
CONFLICT (content): Merge conflict in note2
Automatic merge failed; fix conflicts and then commit the result.
```

You solve each file on its own, and you commit the merge only once all of them are
solved. For each file, you can:

- write the line you want with `echo "..." > <file>`, which also takes away the markers;
- or take one side whole: `git checkout --ours <file>` keeps the branch you are on, and
  `git checkout --theirs <file>` the branch coming in.

Then `git add` each file. `git status` lists the ones still under "Unmerged paths", so
you always know what is left. When none is left, `git commit` finishes the merge.

---

## Mission: The Last Change Wins

Merge `camille-edits` into `main`. In each file with a conflict, keep the side whose commit to that file is the newest.

**Expected result**

A merge commit on `main`, each file with the newest change's line, and no conflict markers anywhere.
