Error messages and notes often point at a line: "error on line 14", "see line 230".
Numbered lines take you there at once, without counting.

`-n` (number) puts a number before every line:

Try it in the practice folder below:

```playground
number
```

```bash
cat -n poem.txt
```

```text
     1	Roses are red,
     2	violets are blue,
     3
     4	this file has a gap
```

`-b` numbers only the lines that hold something, so the empty line 3 above gets no
number and the last line becomes 3. Run `cat -b poem.txt` to see it.

Two more options help when a file looks wrong:

| Option | Does                                                                  |
| ------ | --------------------------------------------------------------------- |
| `-s`   | squeezes several empty lines in a row into one                        |
| `-A`   | shows what you can't see: `$` at the end of each line, `^I` for a tab |

`-A` is how you catch a stray space at the end of a line, or a tab where a config file
wanted spaces. `settings.txt` in the practice folder below looks fine with `cat`; look
at it with `-A`:

```playground
hidden
```

```bash
cat -A settings.txt
```

```text
name = shop $
^Iport = 80$
$
$
$
colour = blue$
```

Now you see it all: a space before the `$` on the first line, a tab at the start of the
second, and three empty lines. `cat -s settings.txt` squeezes those three into one.

---

## Mission: Line 137

One of the admins' notes says which line of a long config file holds the key for the
HX accounts. Read the note, then show that line together with its number.

**Expected result**

The line with the key is on the screen with its number in front of it, as the note
said.
