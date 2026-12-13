Scripts fail in quiet ways: a name with a space splits in two, a folder that isn't there
gets "used" anyway, and the script carries on and prints that all went well. A few habits
catch that.

**Watch it run.** `bash -x script.sh` prints each line, with its variables filled in,
before running it, marked with `+`. You see exactly where it went wrong.

**Quote every variable.** `cp $f $2` breaks on `my notes.txt`; `cp "$f" "$2"` doesn't.
Most script bugs are a missing pair of quotes.

**Check before you act.** An `if [ ! -d "$1" ]` at the top, with a clear message and
`exit 1`, beats a dozen errors further down.

**Stop on the first error.** Near the top of a script:

| Line              | Makes the script                                    |
| ----------------- | --------------------------------------------------- |
| `set -e`          | stop as soon as a command fails                     |
| `set -u`          | stop when it reads a variable that was never set    |
| `set -o pipefail` | count a pipeline as failed if any part of it failed |

They are often written together: `set -euo pipefail`.

---

## Mission: Fix the Copier

`.cache-sync/tools/copy-all.sh` was written in a hurry. It copies every file of a folder
(its first argument) into another (its second), and prints `copied N files`. Run it on
folders whose names have spaces, or on a folder that isn't there, and watch it misbehave.

Fix it so that:

- it works on folders and files whose names hold spaces;
- given a first argument that isn't a folder, it prints `No such folder: ` and what it
  was given, copies nothing, and ends with status 1.

**Expected result**

The copier copies every file and counts them right, spaces or not, and refuses a folder
that isn't there with `No such folder: <name>` and status 1.
