```message
Lukas: Someone put a full stop at the end of the footer, and Maya says it doesn't belong there. Who wrote that line? I'd like to ask them why. Then please take it out.
```

**git blame** shows, for every line of a file, the last commit that changed it. Try it in the playground, on the practice
repository's colours:

```playground
history
```

```bash
git blame colours.css
```

```text
018aa374 (Sofia Rossi 2026-02-03 14:05:00 +0000 1) h1 {
670c6aba (Sofia Rossi 2026-02-06 12:10:00 +0000 2)   color: teal;
018aa374 (Sofia Rossi 2026-02-03 14:05:00 +0000 3) }
```

Each line starts with the short id of the commit, then in brackets its author, its
date and the line's number, and after the brackets the line itself. A `^` in front of
the id means the line comes from the very first commit: `git blame home.html` in the
playground starts most of its lines with `^b07ca94`, Lukas's first commit.

The name sounds harsh, but it isn't about blaming anyone. It answers the question "why
is this line like this?": with the id, `git show` opens the commit and its message,
which should say why.

For a long file, `-L` shows only some lines: `git blame -L 7,8 home.html` shows lines
7 and 8.

To change the line itself, `sed -i 's/old/new/' file` from the rebase lessons does it.
In its pattern a `.` stands for any character, so a real full stop is written `\.`.

---

## Mission: Who Wrote the Footer?

Find out who last changed the footer line of `index.html`, then take the full stop out of it in a commit of your own. The rest of the page stays as it is.

**Expected result**

Git showed you who wrote the footer line, and your newest commit takes out its full stop and changes nothing else.
