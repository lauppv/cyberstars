When a script does the same few steps in several places, give those steps a name: a
**function**. Write it once, at the top, and call it like any command.

In the practice folder below, these lines are in `greet.sh`; run `bash greet.sh`:

```playground
greet
```

```bash
greet() {
  echo "Hello, $1"
}

greet Ana
greet Dan
```

```text
Hello, Ana
Hello, Dan
```

Open `greet.sh` in the file panel, add a line `greet Ioana` at the end, save, and run it
again: a third line.

Inside a function, `$1`, `$2` and `$#` are the function's own arguments, not the
script's. `local name=value` keeps a variable inside the function, so it doesn't change
one of the same name outside.

A function ends with the status of its last command, or with `return 1` to say it failed:
`return` is to a function what `exit` is to a script.

A function must be written before the line that calls it, since bash reads the script
from the top.

---

## Mission: Is Everything There?

Write `.cache-sync/tools/check-files.sh`, around a function named `check_file` that
takes one file name and prints:

- `MISSING name` if there is no such file,
- `EMPTY name` if it is there but empty,
- `OK name` otherwise.

The script calls `check_file` once for each of its arguments, in order.

**Expected result**

For any list of names, the script prints one line per name, `OK`, `EMPTY` or `MISSING`,
and its work is done by a function called `check_file`.
