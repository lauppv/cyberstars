The first lines of a big file tell you what it is: the column names of a table, the
start of a log, the title of a report. You rarely need more to know whether it is the
file you want.

**head** prints the first 10 lines of a file. Try it in the practice folder below:

```playground
first
```

```bash
head prices.csv
```

```text
product,price,stock
apples,1.20,340
bread,2.50,80
cheese,6.90,25
eggs,3.10,120
flour,1.80,60
grapes,4.20,45
honey,7.50,18
juice,2.90,70
lemons,0.60,200
```

Ten lines: the column names, then the first nine products. The file has more; type
`cat prices.csv` to see them all.

`-n` and a number choose how many:

```playground
count
```

```bash
head -n 3 prices.csv
```

```text
product,price,stock
apples,1.20,340
bread,2.50,80
```

The column names and two products. `-n 3` can also be written `-3`. With several files, `head` prints a few lines of each,
under the file's name.

A **CSV** file is a table written as text: one row per line, the columns split by
commas, and usually the column names on the first line. That is why `head` is the
first thing to try on one.

---

## Mission: What They Keep

You stand where Halvenor keeps its exports. The client export is hundreds of lines
long: show only its column names and its first five clients.

**Expected result**

Six lines are on the screen: the line with the column names, then the first five
clients.
