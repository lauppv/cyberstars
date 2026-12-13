A script, piece by piece:

| Piece                             | Does                              |
| --------------------------------- | --------------------------------- |
| `#!/bin/bash`, `chmod +x`         | lets the script start by its path |
| `name=value`, `"$name"`           | keeps a value, reads it           |
| `$1`, `$#`, `"$@"`                | the arguments it was given        |
| `$(command)`                      | puts a command's answer in place  |
| `for f in dir/*.txt; do ... done` | the same steps for every file     |
| `if [ -d "$1" ]; then ... fi`     | checks before it acts             |
| `exit 1`                          | stops and says it failed          |

Test a tool on a folder you know, then on one where it should say no.

---

## Mission: The Collector

Typing the same `cp` on every server is slow. Write `.cache-sync/tools/collect.sh`,
which collects config files for you:

- It takes a folder as its first argument.
- If that is not a folder, it prints `No such folder: ` and what it was given, and
  ends with status 1.
- Otherwise it copies every `.conf` file of that folder into
  `~/.cache-sync/proof/configs` (making that folder if it isn't there), and prints
  `took ` and the file's name for each one, in name order: `took db.conf`.

Then run it on Halvenor's config folder.

**Expected result**

The script does what the list says on any folder, and Halvenor's four config files are
in `.cache-sync/proof/configs`.
