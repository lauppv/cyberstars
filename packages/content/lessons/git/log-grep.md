```message
Camille: For the monthly notes I need every fix we made. Can you find the commits whose message says Fix?
```

`--grep` filters by the **message**: it keeps the commits whose message contains the
text you give.

```bash
git log --oneline --grep=footer
```

The text is case sensitive: `--grep=fix` doesn't find `Fix the footer`. Add `-i` to
ignore case:

```bash
git log --oneline -i --grep=fix
```

Good messages make this work: when every bug fix starts with `Fix`, one `--grep` lists
them all. One more reason to write clear messages.

`--author`, `--since` and `--grep` combine: all of them must match.

---

## Mission: Every Fix

List the commits whose message contains `Fix`, one line each.

**Expected result**

Every commit with `Fix` in its message, newest first, one line each.
