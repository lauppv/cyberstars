```message
Lukas: Someone put our server's login, deploy@cyberstars.example, somewhere in the code. I don't know which file. Who added it, and when?
```

`--grep` searches the messages. To search the **changes** themselves, use `-S`: it
keeps the commits that added or removed the text you give, in any file.

```bash
git log -S "Learn to code"
```

```text
commit 33eed72...
Author: Maya Thompson <maya@example.com>
Date:   Mon Mar 2 11:15:00 2026 +0000

    Start the CyberStars site
```

People call it the **pickaxe**: it digs through every change ever made. It answers
questions like "when did this line appear?" or "when did this function disappear?",
even when you don't know where to look.

Add `-p` to see each commit's changes too, and so the line itself.

---

## Mission: Who Added the Login?

Find the commit that added `deploy@cyberstars.example` to the code, with its author
and its date.

**Expected result**

`git log` shows the one commit that added it, with its author and date.
