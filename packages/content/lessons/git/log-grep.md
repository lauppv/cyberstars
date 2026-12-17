```message
Camille: For the monthly notes: one of our fixes was about a typo. What exactly did that commit change? I need the line before and after.
```

`--grep` filters by the **message**: it keeps the commits whose message contains the
text you give. Its name comes from `grep`, the Linux command that searches text.

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git log --oneline --grep=lists
```

```text
14fb2b9 Add lists/list2
241de17 Add lists/list1
```

Capital letters matter here too: `--grep=fix` finds nothing there, since its fixes are
written `Fix note3` and `Fix note1`. Add `-i` to ignore the
difference. The `i` is for "ignore case", and the case of a letter is
whether it is capital or small:

```bash
git log --oneline -i --grep=fix
```

This is where good messages pay off. When every bug fix starts with `Fix`, one `--grep`
finds them all. One more reason to write clear messages.

Filters also work together: `--author`, `--since` and `--grep` in one command keep only
the commits that match all of them.

---

## Mission: The Typo Fix

Find the commit whose message talks about a typo, and show what it changed.

**Expected result**

Git showed that commit's change: the line it took out and the line it put in.
