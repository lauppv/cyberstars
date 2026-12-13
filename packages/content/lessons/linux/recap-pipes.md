Where output goes, in one table:

| Written            | Does                                                |
| ------------------ | --------------------------------------------------- |
| `cmd > file`       | output into a file, emptied first                   |
| `cmd >> file`      | output added to the end of a file                   |
| `cmd < file`       | the file as the command's input                     |
| `cmd1 \| cmd2`     | the first one's output as the second one's input    |
| `cmd 2> file`      | errors into a file; `2> /dev/null` throws them away |
| `... \| xargs cmd` | the lines as arguments of a command                 |

A report is many small commands adding to one file: `>` for its first line, `>>` for
every line after.

---

## Mission: The Report

Build the November report in `~/.cache-sync/proof/report.txt`, laid out exactly like
this:

```text
HX REPORT, NOVEMBER
moves: (how many November transfers went to any HX account)
(every November transfer into HX-9035, in time order)
-- end --
```

The first and last lines are yours to write. The number and the transfers come from the
ledger, never typed by hand.

**Expected result**

`.cache-sync/proof/report.txt` has the title, the count of HX moves, the HX-9035
transfers in time order, and the closing line.
