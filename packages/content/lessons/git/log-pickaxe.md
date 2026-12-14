```message
Lukas: Someone put our server's login, deploy@cyberstars.example, somewhere in the code. I don't know which file. Who added it, and when?
```

`--grep` searches the messages. But what if the message doesn't mention what you are
looking for? Then search the **changes** themselves, with `-S`. It keeps the commits
that added or removed the text you give, in any file:

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git log -S "Try anything"
```

```text
commit d118989b1f8b9ead2f7da36aaf49c521b6f1164a
Author: Camille Laurent <camille@example.com>
Date:   Thu Feb 5 10:20:00 2026 +0000

    Say hello on the home page
```

Here Git found the commit where "Try anything" first appeared on the home page,
Camille's. Later she changed that line to "Try anything here, nothing breaks.", but the
words "Try anything" stayed, so `-S` doesn't list that commit: it looks for changes in
how many times the text is there. `git log -S "nothing breaks"` finds the later one.

People call `-S` the **pickaxe**, after the tool miners dig with: it digs through every
change ever made. It answers questions like "when did this line appear?" or "when did
this function disappear?", even when you don't know which file to look in.

Add `-p` to see each commit's changes too, with their `-` and `+` lines, so you see the
line itself. The `p` is for "patch", another word for a change.

---

## Mission: Who Added the Login?

Find the commit that added `deploy@cyberstars.example` to the code, with its author
and its date.

**Expected result**

`git log` shows the one commit that added it, with its author and date.
