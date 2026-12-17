Plain `sort` compares text, character by character, which goes wrong with numbers:
`100` comes before `9`, because `1` comes before `9`. And it compares whole lines,
while you often care about one column.

| Option   | Does                                                    |
| -------- | ------------------------------------------------------- |
| `-n`     | compares numbers as numbers: `9` before `100`           |
| `-k 3`   | sorts by the third column (columns are split by spaces) |
| `-t ','` | the columns are split by commas instead, as in a CSV    |
| `-u`     | keeps only one of each line                             |
| `-h`     | understands sizes like `4K`, `2M`, `1G`                 |

They combine: `sort -t ',' -k 2 -n` sorts a CSV by its second column, as numbers.

Try it in the practice folder below:

```playground
numbers
```

```bash
sort -k 2 -n scores.txt
```

```text
Ana 9
Dan 41
Ion 100
```

Now leave out `-n`, `sort -k 2 scores.txt`: `Ion 100` comes first, because as text
`1` comes before `4` and `9`.

With `-r`, the biggest number comes first.

---

## Mission: The Biggest Moves

`payouts.txt` holds 60 payouts to HX accounts: the account, the client it came from,
and the amount, split by spaces. Save the **five largest** payouts, the largest first,
into `~/.cache-sync/proof/biggest.txt`.

**Expected result**

`.cache-sync/proof/biggest.txt` holds the five payouts with the biggest amounts, from the
biggest down.
