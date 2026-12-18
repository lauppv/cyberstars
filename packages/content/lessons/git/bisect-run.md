```message
Camille: The page lost its font: everything shows in Times New Roman. It was fine at v1.0, and there are eleven commits since.
Lukas: Don't check them by hand. Write a little script that exits 0 when style.css still has its font-family line, 1 when it doesn't, and let bisect run it.
```

In `git bisect`, you checked each commit yourself and answered good or bad. When a
script can tell, **git bisect run** does the answering for you. It runs the script on
each commit and reads its exit code, the number a program gives back when it ends: 0
means good, 1 means bad.

Try it in the playground. It holds the practice repository of the last lesson, whose
heading lost its colour, and a script in the home folder, `~/colour-check.sh`, with one
line: `grep -q "color:" colours.css`. `grep -q` prints nothing and only gives back 0
when it finds the text, 1 when it doesn't. One `echo` wrote it:
`echo 'grep -q "color:" colours.css' > ~/colour-check.sh`.

```playground
broken-colour
```

```bash
git bisect start HEAD v0.1
git bisect run bash ~/colour-check.sh
```

`git bisect start` takes the bad commit and a good one at once. Then `run` goes on by
itself until it prints the first bad commit:

```text
8e50c969097818547d3b628fd1e289bde8e3c6ff is the first bad commit
```

End it with `git bisect reset`, as before.

One thing to watch: the script must sit **outside** the repository, or be in every
commit. Bisect takes you to old commits, and a script added only lately would vanish
halfway. That's why the playground's script sits in your home folder, and yours should too.

---

## Mission: Let the Script Find It

Write a check script of your own in your home folder, use it with bisect to find the commit that lost the font, then end the bisect. Your home folder doesn't run scripts directly, so run yours with `bash`.

**Expected result**

Git names the first bad commit, and you are back on `main`.
