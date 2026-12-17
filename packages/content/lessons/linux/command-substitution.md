Sometimes you need the answer of one command inside another: a count in a sentence, a
date in a file name. `$( )` runs the command inside it and puts what it printed in its
place:

Try it in the practice terminal below:

```playground
date
```

```bash
echo "Today is $(date +%A)"
```

```text
Today is Monday
```

Your answer says the name of the day you run it. `date +%A` printed the day, and
`$( )` put it in the sentence.

It works anywhere a value does, a variable too:

```playground
count
```

```bash
files=$(ls | wc -l)
echo "There are $files files here"
```

```text
There are 3 files here
```

`ls | wc -l` counted three names, and `files` kept the number.

For a count of lines you often want the number alone. `wc -l notes.txt` prints the
number and then the name; `wc -l < notes.txt` hands the file to `wc` through `<`, so
`wc` doesn't know its name and prints only the number. The Pipes and Redirects part
explains `<`; here it is enough to know the trick:

```playground
lines
```

```bash
echo "notes.txt has $(wc -l < notes.txt) lines"
```

```text
notes.txt has 42 lines
```

`wc -l notes.txt` alone prints `42 notes.txt`: the number and the name.

The end of line `$( )` captures is dropped, so the answer fits in the middle of a
sentence.

---

## Mission: Count It Yourself

Write `.cache-sync/tools/count.sh`. Given a log's name as its first argument, it
prints one line: the log's name, then `has`, then how many lines it has, then
`lines`. For example: `mail.log has 7 lines`.

**Expected result**

For any log it is given, the script prints one line, `<name> has <number> lines`, with
the number it counted itself.
