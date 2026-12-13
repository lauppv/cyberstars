The case keeps asking the same thing about different accounts: how many moves, how much
money. A tool answers it the same way every time.

It needs only what you have used already: arguments, a check with `if`, `$( )` and `awk`.
Inside `awk`, a value from the shell comes in with `-v`:

```bash
awk -v who="$2" '$1 == who {print $2}' scores.txt
```

`-v who="$2"` makes an `awk` variable `who` from the script's second argument, and
`$1 == who` keeps only the lines whose first column is exactly that, not lines where it
merely appears.

---

## Mission: The Account Report

Write `.cache-sync/tools/report.sh`. It takes a ledger and an account. Its lines read
`date client -> account amount EUR`. It prints three lines:

```text
Report for HX-9035
moves: 3
total: 90.5
```

counting only the lines whose account column is exactly the one given, and adding their
amounts. Given a ledger file that isn't there, it prints `No such file: ` and what it was
given, and ends with status 1.

**Expected result**

For any ledger and account, the script prints the title, the number of moves into that
account and their total; for a missing ledger, `No such file: <name>` and status 1.
