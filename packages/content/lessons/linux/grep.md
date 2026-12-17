One word in a file of thousands of lines: this is the search every Linux user types
every day. **grep** prints only the lines that hold the text you ask for.

Try it in the practice folder below:

```playground
search
```

```bash
grep error server.log
```

```text
10:02 error disk full
11:40 error mail server down
```

`server.log` has six lines; type `cat server.log` to see them all. Two hold `error`.

Every line with `error` in it is printed; every other line is left out. The text can
be anywhere in the line, inside a longer word too: `grep port` also finds `report`. Try
`grep port server.log` above: it prints `10:15 info report sent to Ana`.

If the text has spaces, put it in quotes:

```playground
phrase
```

```bash
grep "disk full" server.log
```

```text
10:02 error disk full
```

One line: the only one with those two words side by side.

When no line holds it, `grep` prints nothing and the prompt comes back. That isn't an
error: it means "not found".

`grep` tells capital letters from small ones: `grep Error` doesn't find `error`. Try
`grep Error server.log`: it prints only `10:30 Error in the payments page`. The next
lesson shows how to ignore that.

---

## Mission: Lying Around

Admins write more into their logs than they should. Halvenor's application log has
1,500 lines: show only the ones that mention a password.

**Expected result**

Only the lines of the application log that mention `password` are on the screen, all
of them.
