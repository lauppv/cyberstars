Five ways to read a file, each for its own case:

| Command          | When                                          |
| ---------------- | --------------------------------------------- |
| `cat file`       | a short file, or several joined into one text |
| `cat -n file`    | when a line number matters                    |
| `head -n N file` | what a file is: its first lines               |
| `tail -n N file` | what happened last: its last lines            |
| `wc -l file`     | how many lines, so how many things            |
| `less file`      | a long file, read a screen at a time          |

---

## Mission: The First Proof

Next to the notes there is a folder `finance` that Owen Pryce, the finance director,
keeps for himself. Three of its files make your first piece of proof:

1. The table of HX accounts: its column names and the accounts in it.
2. The log of money moved: the five newest moves.
3. The list of every move made this year, one per line: how many there are.

**Expected result**

Three answers are on the screen, each from its own file: the HX table's column names
with the three accounts, the five newest moves, and the number of moves this year with
the list's name.
