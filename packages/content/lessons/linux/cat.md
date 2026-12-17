Settings, notes and scripts on a Linux machine are plain text files, often short.
**cat** is the quickest way to read one: it prints the whole file on the screen.

Try it in the practice folder below:

```playground
read
```

```bash
cat shopping.txt
```

```text
bread
milk
apples
```

The three lines of the file, as they are written in it.

Give it several files and it prints them one after the other, as one text. That is
where its name comes from: it con**cat**enates, joins them end to end.

```playground
join
```

```bash
cat monday.txt tuesday.txt
```

```text
Monday: call the bank
Tuesday: send the report
```

The files come out in the order you name them. Try `cat tuesday.txt monday.txt`:
Tuesday comes first now.

`cat` is made for short files. A file of thousands of lines runs off the top of the
screen before you can read it; the next lessons show the tools for those.

---

## Mission: Two Halves

You stand in the admins' hidden notes. One of their notes is split into two files, a
first and a second half.

Read both halves as one text, first half first, with a single command.

**Expected result**

The whole note is on the screen, its first half above its second, printed by one
command.
