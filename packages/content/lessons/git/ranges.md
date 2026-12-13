```message
Lukas: The live site runs the code of "Add the deploy script", that's the last one I deployed. What has been committed since? That's what goes out next.
```

Lukas wants to know what was committed since a certain commit. For questions like this,
Git has **ranges**. Two commits with `..` between them make a range: `A..B` means "the
commits you can reach from B, but not from A". To reach a commit means to get to it by
walking back from parent to parent. In a straight history, it simply means "everything
after A, up to and including B".

```bash
git log --oneline HEAD~3..HEAD
```

```text
4396105 Update the README
463c462 Add dark mode
d9be63c Fix the footer colour
```

The commit on the left is left out, and the one on the right is in. If you leave out
the right side, Git uses HEAD: `4382e73..` means `4382e73..HEAD`, "everything after
`4382e73`, up to where I am".

Ranges answer questions like "what's new since the last release?". With branches,
later in the course, they'll also answer "what does this branch have that `main`
doesn't?".

---

## Mission: What Goes Out Next

List the commits made after `Add the deploy script`, up to the newest, one line each.

**Expected result**

The commits after the last deploy, newest first, without the deploy commit itself.
