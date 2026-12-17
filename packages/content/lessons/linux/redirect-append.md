`>` starts the file over every time. To add to the end of a file and keep what it
already holds, use `>>`:

Try the three lines one by one in the practice folder below:

```playground
append
```

```bash
echo "Monday: checked" >> diary.txt
echo "Tuesday: checked" >> diary.txt
cat diary.txt
```

```text
Monday: checked
Tuesday: checked
```

Both lines are there, in the order you wrote them. Run the Tuesday line again and
`cat diary.txt`: a third line, `Tuesday: checked` once more.

Each `>>` writes after the last line. If the file isn't there, `>>` makes it, like `>`.

This is how logs grow, and how you build one file from many commands: each one adds
its part.

The one mistake to avoid: a single `>` where you meant `>>` empties the file. There is
no undo, so read the line before you press Enter.

---

## Mission: Two More Months

`hx-moves.txt` holds November's HX moves. Halvenor's older ledgers are in `archive`:
`2026-09.log` and `2026-10.log`. Add the HX lines of September to the end of the file,
then those of October, and keep November's where they are.

**Expected result**

`.cache-sync/proof/hx-moves.txt` holds November's HX lines, then September's, then
October's, each in its ledger's order.
