A tool that falls over when a file is missing is worse than no tool: it fails in the
middle and leaves a mess. **if** lets a script check first and choose what to do.

Try it on one line in the practice folder below:
`if [ -f notes.txt ]; then echo "Found it"; else echo "No notes yet"; fi`

```playground
check
```

```bash
if [ -f notes.txt ]
then
  echo "Found it"
else
  echo "No notes yet"
fi
```

```text
Found it
```

`notes.txt` is there, so the `then` part ran. Now `rm notes.txt` and run the same line
again: `No notes yet`.

`[ ... ]` is a test, with a space after `[` and before `]`. Some of the tests:

| Test              | True when                               |
| ----------------- | --------------------------------------- |
| `[ -e path ]`     | something is there                      |
| `[ -f path ]`     | it is a file                            |
| `[ -d path ]`     | it is a folder                          |
| `[ -z "$x" ]`     | `$x` is empty                           |
| `[ "$a" = "$b" ]` | the two texts are the same              |
| `[ ! -d path ]`   | `!` turns any test around: not a folder |

`else` is optional, and `fi` (if written backwards) closes the block.

Every command ends with an **exit status**: `0` means it worked, any other number that
it failed. The shell keeps the last one in `$?`. A script sets its own with **exit**:
`exit 1` stops the script at once and says it failed, `exit 0` says it worked. Other
tools, and the next command on the line, read that status. In the practice folder,
`ls nothing` then `echo $?` prints `2`; `ls photos` then `echo $?` prints `0`.

---

## Mission: Fail Honestly

Write `.cache-sync/tools/check.sh`. Given a folder as its first argument:

- if it is not a folder, the script prints `No such folder: ` followed by what it was
  given, and ends with a failure status (1);
- if it is a folder, it lists it and ends with success.

**Expected result**

Given a folder, the script lists it and ends with status 0. Given anything else, it
prints `No such folder: <what it was given>` and ends with status 1.
