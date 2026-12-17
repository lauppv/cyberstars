```message
Maya: file1 doesn't say "for free" any more! Who took it out, and when? Then please put it back, without losing anything else in that line.
```

`--grep` searches the messages. But what if the message doesn't mention what you are
looking for? Then search the **changes** themselves, with `-S`. It keeps the commits
that added or removed the text you give, in any file:

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git log -S "bread"
```

```text
commit f988d9836edd01bbc65d3726f12044c376a98886
Author: Camille Laurent <camille@example.com>
Date:   Thu Feb 5 10:20:00 2026 +0000

    Change note1
```

Here Git found the commit where "bread" first appeared in `note1`, Camille's. Later she
changed that line to "buy milk, bread and eggs", but the word "bread" stayed, so `-S`
doesn't list that commit: it looks for changes in how many times the text is there.
`git log -S "eggs"` finds the later one.

People call `-S` the **pickaxe**, after the tool miners dig with: it digs through every
change ever made. It answers questions like "when did this line appear?" or "when did
this function disappear?", even when you don't know which file to look in.

Add `-p` to see each commit's changes too, with their `-` and `+` lines, so you see the
line itself. The `p` is for "patch", another word for a change.

---

## Mission: Where Did "For Free" Go?

Find the commit that took `for free` out of `file1`. Put the words back exactly where they were, keep the rest of the line, and commit it.

**Expected result**

Your new commit gives `file1` its `for free` back, in the same place, and changes nothing else.
