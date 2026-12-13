The text tools, in one table:

| Command                                             | Does                                                   |
| --------------------------------------------------- | ------------------------------------------------------ |
| `sort`, `-n -r -k -t -u`                            | puts lines in order: as numbers, reversed, by a column |
| `uniq -c`                                           | counts repeats that sit together: after `sort`         |
| `cut -d , -f 2`                                     | takes out columns split by one character               |
| `tr`, `base64 -d`                                   | swaps characters, decodes                              |
| `sed 's/old/new/g'`                                 | replaces text on every line                            |
| `awk '{print $2}'`, `awk '{s += $3} END {print s}'` | works with columns, adds them up                       |
| `diff a b`                                          | the lines that differ between two files                |

Most answers come from three or four of these, joined by pipes.

---

## Mission: The Hidden Fee

Halvenor also takes a "card service" fee nobody agreed to. `fees.csv` lists every one:
date, client, the fee's name and its amount, split by commas, no header line. Two
answers, each from the file:

1. The total of all the fees, a number alone.
2. The three clients charged most often: each with how many fees, the most first.

**Expected result**

The screen shows the total of the fees, and the three clients charged most often, each
with its count, the most first.
