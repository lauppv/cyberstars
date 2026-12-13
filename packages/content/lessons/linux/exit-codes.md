Every command ends with a number, its **exit status**: `0` when it worked, anything else
when it didn't. `$?` holds the last one:

```bash
grep -q apple fruits.txt
echo $?
```

```text
0
```

`grep -q` prints nothing and only answers with its status: `0` found, `1` not found.

Two signs join commands by that answer:

| Written    | Runs the second command |
| ---------- | ----------------------- |
| `a && b`   | only if `a` worked      |
| `a \|\| b` | only if `a` failed      |

Together they make a quick yes or no:

```bash
grep -q apple fruits.txt && echo "yes" || echo "no"
```

`mkdir backup && cp notes.txt backup/` copies only if the folder was made, which is why
scripts are full of `&&`.

---

## Mission: Yes or No

The case needs two quick answers, each from one line that prints `FOUND` or `CLEAN`, and
nothing else:

1. Does `halvenor/data/ledger/transfers.log` mention `HX-9035`?
2. Does `halvenor/data/ledger/payroll.log` mention it?

**Expected result**

The screen shows `FOUND` for the transfers ledger and `CLEAN` for the payroll log, each
printed by one line built with `grep -q`, `&&` and `||`.
