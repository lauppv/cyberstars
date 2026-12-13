```message
Lukas: Someone put a full stop at the end of the footer, and Maya says it doesn't belong there. Who wrote that line? I'd like to ask them why.
```

**git blame** shows, for every line of a file, the last commit that changed it:

```bash
git blame menu.css
```

```text
^02bc6aa (Lena Fischer 2026-01-12 09:20:00 +0000 1) nav {
a17e0b31 (Tom Becker   2026-02-03 15:02:00 +0000 2)   color: gold;
^02bc6aa (Lena Fischer 2026-01-12 09:20:00 +0000 3) }
```

Each line starts with the short id of the commit, then in brackets its author, its
date and the line's number, and after the brackets the line itself. A `^` in front of
the id means the line comes from the very first commit.

The name sounds harsh, but it isn't about blaming anyone. It answers the question "why
is this line like this?": with the id, `git show` opens the commit and its message,
which should say why.

For a long file, `-L` shows only some lines: `git blame -L 10,12 menu.css` shows lines
10 to 12.

---

## Mission: Who Wrote the Footer?

Show who last changed each line of `index.html`.

**Expected result**

Every line of `index.html` with its commit and author. The footer line names the
person Lukas is looking for.
