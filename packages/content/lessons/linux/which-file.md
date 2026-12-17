A name can lie. A file called `photo.jpg` can hold text, and a command called `ls` could,
in theory, be any program. Two commands tell you the truth.

**file** looks inside a file, not at its name, and says what it holds:

Try it in the practice folder below:

```playground
truth
```

```bash
file report.pdf holiday.jpg notes
```

```text
report.pdf:  PDF document, version 1.7
holiday.jpg: JPEG image data, JFIF standard 1.01, aspect ratio, density 1x1, segment length 16
notes:       ASCII text
```

Each name, then what is really in it. `notes` has no ending at all, and `file` still
knows it is text.

**which** says where a command really lives: which program runs when you type its
name.

```playground
where
```

```bash
which ls
```

```text
/usr/bin/ls
```

Most programs live in `/usr/bin`. When `which` prints nothing, there is no such
program here: try `which python3`, since this machine has no Python. `type ls` says more: whether a name is a program, a word bash knows
itself, or a shortcut someone set up.

---

## Mission: Not a Photo

`halvenor/data/photos` holds the pictures from the bank's office party. One of them is
not a picture at all: someone hid text behind a photo's name. Find out which one.

Then find where the program `shred`, which the admins' cleanup script calls, really
lives.

**Expected result**

The file that holds text instead of a picture is named on the screen with what it
really holds, and so is the full path of `shred`.
