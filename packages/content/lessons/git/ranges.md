```message
Lukas: The live site runs the code of "Add the deploy script", that's the last one I deployed. What has been committed since? That's what goes out next.
```

Two commits with `..` between them make a **range**: `A..B` means the commits you
reach from B but not from A. In a straight history, that is "after A, up to B".

```bash
git log --oneline HEAD~3..HEAD
```

```text
4396105 Update the README
463c462 Add dark mode
d9be63c Fix the footer colour
```

The commit on the left is left out; the one on the right is in. Leave out the right
side and Git uses HEAD: `4382e73..` is `4382e73..HEAD`.

Ranges answer questions like "what is new since the last release?" or "what does
this branch have that main doesn't?", which you'll meet with branches.

---

## Mission: What Goes Out Next

List the commits made after `Add the deploy script`, up to the newest, one line each.

**Expected result**

The commits after the last deploy, newest first, without the deploy commit itself.
