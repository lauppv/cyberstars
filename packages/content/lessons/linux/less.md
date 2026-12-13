A long file doesn't fit on a screen, and `cat` sends most of it past before you can
read it. **less** shows a file one screen at a time, and lets you move around and
search in it. `man` shows its pages the same way.

```bash
less report.txt
```

Inside `less` these keys move you around:

| Key                | Does                        |
| ------------------ | --------------------------- |
| Space or `f`       | next screen                 |
| `b`                | screen back                 |
| ↓ and ↑            | one line down or up         |
| `g` and `G`        | start and end of the file   |
| `/word` then Enter | searches for `word` forward |
| `n` and `N`        | next and previous match     |
| `q`                | quits                       |

`less -N` numbers the lines, like `cat -n`.

The terminal here has no screen to page on, so `less` prints the whole file at once,
as `cat` does, and you scroll up to read it. On your own computer it pages, and that is
the reason it exists.

---

## Mission: The Handbook

The admins keep a long handbook in `ops`. Read it with the tool made for long files,
and find what it says about Fridays.

**Expected result**

The handbook was shown by the tool made for long files, and you know what it says
about Fridays.
