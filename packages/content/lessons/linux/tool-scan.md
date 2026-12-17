An investigator's first question about a login log is who kept trying and failing. That
is a pipeline you already know, and a script makes it a tool you can run on any log.

The pieces:

- `grep 'Failed login'` keeps the failures;
- `awk '{print $NF}'` prints each line's **last** column (`NF` is the number of columns,
  so `$NF` is the last one): here, the address the attempt came from;
- `sort | uniq -c | sort -rn` counts each address, the most first;
- `awk '$1 >= 3 {print $1, $2}'` keeps only the ones counted at least three times, and
  prints them without `uniq`'s leading spaces.

Run each piece on a real log before you join the next one. The practice folder below
has a small `login.log` for that; here are the first two pieces together:

```playground
pieces
```

```bash
grep 'Failed login' login.log | awk '{print $NF}'
```

```text
10.0.0.7
10.0.0.7
10.0.0.12
10.0.0.7
10.0.0.12
10.0.0.12
10.0.0.30
```

Seven failed attempts, the address of each. Add the next pieces one at a time and watch
the list change.

---

## Mission: The Knock Counter

Write `.cache-sync/tools/scan-logins.sh`. Given a login log as its first argument, it
prints one line for each address with **at least three** failed logins: the count, a
space, the address, the most failures first.

A failed login reads like
`Nov 30 01:02:00 sshd: Failed login for admin from 203.0.113.77`: the address is always
the last word.

**Expected result**

For any login log, the script prints `<count> <address>` for each address with three
failures or more, the most first, and nothing for a log with none.
