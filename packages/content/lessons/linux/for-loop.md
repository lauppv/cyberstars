Doing the same thing to every file of a folder is the most common reason to write a
script. A **for loop** runs the same commands once for each item of a list:

In the practice terminal below, type the loop on one line, with `;` where the lines
break: `for name in Ana Mihai Ioana; do echo "Hello, $name"; done`.

```playground
names
```

```bash
for name in Ana Mihai Ioana
do
  echo "Hello, $name"
done
```

```text
Hello, Ana
Hello, Mihai
Hello, Ioana
```

Three names, three turns, three lines.

Each time round, the variable (`name` here) holds the next item. The commands between
`do` and `done` are the loop's body; indenting them is only for the reader.

With a wildcard the list is every file that fits:

Try it on one line in the practice folder below: `for f in photos/*.jpg; do echo "$f"; done`.

```playground
files
```

```bash
for f in photos/*.jpg
do
  echo "$f"
done
```

```text
photos/beach.jpg
photos/mountains.jpg
```

Two pictures; `photos/notes.txt` didn't fit `*.jpg`.

`$f` is the path as the pattern wrote it: `photos/beach.jpg`. The files come in name
order. When you want the name alone, `basename "$f"` prints it: `beach.jpg`.

One trap: when nothing fits, the pattern stays as it is, and the loop runs once with
`$f` holding `photos/*.jpg`. Put `shopt -s nullglob` near the top of the script, and a
pattern that fits nothing becomes nothing: the loop then doesn't run at all.

`do` can go on the first line after a `;`: `for f in *.txt; do`.

---

## Mission: Every Log

Write `.cache-sync/tools/sizes.sh`. Given a folder as its first argument, it prints one
line for every `.log` file in it, in name order: the file's path as `folder/name`, a
colon, then how many lines it has. For example: `logs/mail.log: 8 lines`.

It must work for any number of logs: none, a few or many.

**Expected result**

For any folder, one line per log, `<folder>/<name>: <number> lines`, in name order, and
nothing at all for a folder with no logs.
