```message
Oliver: Approved! Merge it into main, with a merge commit called Merge the daily quiz, so the quiz shows as one piece of work in the history.
Oliver: Camille pushed to main a minute ago, so start from the newest. And clean up the branch afterwards, everywhere.
```

The last step of a review round, all of it from earlier parts:

- switch to `main` and bring it up to date;
- merge with `--no-ff`, which makes a merge commit even when Git could just slide
  `main` forward ("ff" is short for fast-forward), and `-m` for its message;
- push `main`;
- delete the branch, here and on the server.

Why a merge commit here? So the quiz shows in the history as one piece of work, with all
its commits joined at one point. On GitHub, the green Merge button of a pull request
does the first steps of this list on the server.

---

## Mission: Merge the Quiz

Merge `quiz` into the newest `main` with a merge commit `Merge the daily quiz`, push
`main`, then delete `quiz` on your computer and on the server.

**Expected result**

The server's `main` ends with `Merge the daily quiz`, joining Camille's newest commit
and your quiz; `quiz` exists neither here nor on the server.
