```message
Camille: For the monthly notes I need every fix we made. Can you find the commits whose message says Fix?
```

`--grep` filters by the **message**: it keeps the commits whose message contains the
text you give. Its name comes from `grep`, the Linux command that searches text.

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git log --oneline --grep=lesson
```

```text
36b2078 Add a lesson about lists
017afad Add a lesson about loops
```

Capital letters matter here too: `--grep=fix` finds nothing there, since its fixes are
written `Fix the heading colour` and `Fix the hello line`. Add `-i` to ignore the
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

## Mission: Every Fix

List the commits whose message contains `Fix`, one line each.

**Expected result**

Every commit with `Fix` in its message, newest first, one line each.
