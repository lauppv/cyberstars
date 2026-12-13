```message
Camille: The browser tab says "CyberStar" without the s! It was fine at v1.0, and there are seven commits since. Can you find which one broke it?
```

You know something worked at one commit and is broken at a later one, but there are
many commits in between. Which one broke it? **git bisect** finds it for you, the way
you'd guess a number between 1 and 100: is it bigger than 50? Smaller than 75? Each
answer cuts the list in half, so even 1,000 commits take only about 10 steps. To bisect
means to cut in two.

You start it and tell it one bad commit and one good one:

```bash
git bisect start
git bisect bad
git bisect good v1.0
```

`git bisect bad` with no id means "the commit I'm on now is broken". Then Git takes you
to a commit in the middle and waits for your answer:

```text
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[32bb3b7...] Say that it is free
```

("Revisions" is another word for commits.) Look at the problem there, here with
`grep '<title>' index.html`, and answer `git bisect good` or `git bisect bad`. Git jumps
to the next middle, and so on, until it says:

```text
0624d814e190f99d7edf9a76e60e41feb11fb0a7 is the first bad commit
```

Then end the search, which takes you back to where you started:

```bash
git bisect reset
```

---

## Mission: The Missing S

Use bisect to find the commit that turned the title into `CyberStar`, then end the
bisect.

**Expected result**

Git names the first bad commit, and you are back on `main`.
