```message
Camille: My new-colours branch clashes with Diego's work on main, in two files this time.
Maya: Decided in the meeting: keep Diego's title, "CyberStars: Learn by Doing", but Camille's background colour, #101826. Can you merge it like that?
```

A merge can have conflicts in several files at once. Git stops and lists every one of
them. In the playground's practice repository, Camille's `new-look` branch and Diego's
work on `main` changed the same lines of two files. On `main`, run
`git merge new-look`:

```playground
two-files
```

```text
Auto-merging colours.css
CONFLICT (content): Merge conflict in colours.css
Auto-merging home.html
CONFLICT (content): Merge conflict in home.html
Automatic merge failed; fix conflicts and then commit the result.
```

You solve each file on its own, and you commit the merge only once all of them are
solved. For each file, you can:

- edit it in the file panel, keeping what you want and removing the markers;
- or take one side whole: `git checkout --ours <file>` keeps the branch you are on, and
  `git checkout --theirs <file>` the branch coming in.

Then `git add` each file. `git status` lists the ones still under "Unmerged paths", so
you always know what is left. When none is left, `git commit` finishes the merge.

---

## Mission: Two Files, Two Choices

Merge `new-colours` into `main`. In `index.html`, keep Diego's title from `main`; in
`style.css`, keep Camille's background colour from `new-colours`.

**Expected result**

A merge commit on `main` whose `index.html` has `<h1>CyberStars: Learn by Doing</h1>`,
whose `style.css` has `background: #101826;`, and no conflict markers anywhere.
