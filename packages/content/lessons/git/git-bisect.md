```message
Camille: The browser tab says "CyberStar" without the s! It was fine at v1.0, and there are seven commits since. Can you find which one broke it?
```

When you know something worked at one commit and is broken at a later one, **git
bisect** finds the commit that broke it. It cuts the list in half at each step, so
even 1,000 commits take only about 10 steps.

You start it and tell it one bad commit and one good one:

```bash
git bisect start
git bisect bad
git bisect good v1.0
```

`git bisect bad` with no id means "the commit I'm on is broken". Git then checks out a
commit in the middle and asks you about it:

```text
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[32bb3b7...] Say that it is free
```

Look at the problem there, here with `grep '<title>' index.html`, and answer
`git bisect good` or `git bisect bad`. Git jumps to the next middle, and so on, until
it says:

```text
0624d814e190f99d7edf9a76e60e41feb11fb0a7 is the first bad commit
```

Then end it, which takes you back to where you started:

```bash
git bisect reset
```

---

## Mission: The Missing S

Use bisect to find the commit that turned the title into `CyberStar`, then end the
bisect.

**Expected result**

Git names the first bad commit, and you are back on `main`.
