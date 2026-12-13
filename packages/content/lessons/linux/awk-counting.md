`awk` can keep numbers between lines, which turns it into a calculator for columns.

A variable needs no setting up: it starts at 0. `+=` adds to it. And an `END { }` block
runs once, after the last line:

```bash
awk '{total += $2} END {print total}' sales.txt
```

```text
1250
```

Every line adds its second column to `total`; at the end, `total` is printed.

A variable can also hold many numbers, one per name, written `sum[name]`. That counts
or adds per group, and `for (k in sum)` walks over the names at the end:

```bash
awk '{sum[$1] += $2} END {for (k in sum) print k, sum[k]}' sales.txt
```

```text
Ana 700
Dan 550
```

The names come out in no fixed order; add `| sort` if you need one.

---

## Mission: How Much

Two numbers for the report, both from the November ledger's transfers to HX accounts
(the amount is the sixth column):

1. The total amount moved to HX accounts, a number alone.
2. The total for each HX account: one line per account, the account and its total.

**Expected result**

The screen shows the total moved to HX accounts in November, and the total for each of
the three HX accounts, each worked out by `awk`.
