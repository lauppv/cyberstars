A list in no order is hard to read and harder to compare. **sort** prints the lines of
a file in order, alphabetically by default:

Try it in the practice folder below:

```playground
order
```

```bash
sort fruits.txt
```

```text
apple
banana
cherry
```

`cat fruits.txt` shows the file as it is written: banana, cherry, apple. Try
`sort -r fruits.txt` too, from the table below.

The file itself doesn't change: `sort` only prints. Save the order with `>`, or with
`-o`:

```playground
save
```

```bash
sort fruits.txt > fruits-sorted.txt
```

`cat fruits-sorted.txt` shows the sorted list, and `cat fruits.txt` the old order,
untouched.

Options for the order:

| Option | Does                              |
| ------ | --------------------------------- |
| `-r`   | the other way round: Z to A       |
| `-f`   | ignores capital and small letters |

`sort` also reads from a pipe, which makes it the middle of many pipelines:
`grep ... | sort | head`.

---

## Mission: Who Has a Key

`ops/access-list.txt` lists everyone with access to Halvenor's servers, in no order.
Make two things from it:

1. Save the whole list, sorted A to Z, into `~/.cache-sync/proof/staff-sorted.txt`.
2. Show on the screen the one name that comes **last** in the alphabet, alone.

**Expected result**

`.cache-sync/proof/staff-sorted.txt` holds every name, A to Z, and the screen shows the
last name in the alphabet, found with `sort`.
