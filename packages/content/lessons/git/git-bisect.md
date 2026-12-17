```message
Camille: The browser tab says "CyberStar" without the s! It was fine at v1.0, and there are seven commits since. Can you find which one broke it, and undo it? It's already on the server, so the safe way.
```

You know something worked at one commit and is broken at a later one, but there are
many commits in between. Which one broke it? **git bisect** finds it for you, the way
you'd guess a number between 1 and 100: is it bigger than 50? Smaller than 75? Each
answer cuts the list in half, so even 1,000 commits take only about 10 steps. To bisect
means to cut in two.

Try it in the playground. In its practice repository, the heading lost its colour:
`colours.css` says `colr` where it should say `color`. It was fine at the tag `v0.1`,
and there are seven commits since:

```playground
broken-colour
```

You start it and tell it one bad commit and one good one:

```bash
git bisect start
git bisect bad
git bisect good v0.1
```

`git bisect bad` with no id means "the commit I'm on now is broken". Then Git takes you
to a commit in the middle and waits for your answer:

```text
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[36b20780cd473ba61a159293ca47d411cb93e037] Add a lesson about lists
```

("Revisions" is another word for commits.) Look at the problem there, here with
`grep color colours.css`, and answer `git bisect good` or `git bisect bad`: when grep
finds `color: teal;` the commit is good, and when it prints nothing it is bad. Git jumps
to the next middle, and so on, until it says:

```text
8e50c969097818547d3b628fd1e289bde8e3c6ff is the first bad commit
```

Here that is Sofia's `Make the heading bold`, and Git shows it under that line, like
`git show --stat`.

Then end the search, which takes you back to where you started:

```bash
git bisect reset
```

---

## Mission: The Missing S

Use bisect to find the commit that turned the title into `CyberStar`, end the bisect, and undo that commit without changing the history.

**Expected result**

Git named the first bad commit, you are back on `main`, and a new commit undoes the bad one, so the title says `CyberStars` again.
