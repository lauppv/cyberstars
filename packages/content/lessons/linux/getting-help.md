Nobody remembers every option of every command. People who work in a terminal look
them up many times a day, and Linux keeps the answers on the machine itself.

Most commands print a short summary of their options with `--help`:

```bash
mkdir --help
```

```text
Usage: mkdir [OPTION]... DIRECTORY...
Create the DIRECTORY(ies), if they do not already exist.

  -m, --mode=MODE   set file mode (as in chmod), not a=rwx - umask
  -p, --parents     no error if existing, make parent directories as needed
  -v, --verbose     print a message for each created directory
...
```

The long version is the **manual**, opened with **man** and the command's name:

```bash
man mkdir
```

A manual page always has the same parts: **NAME** (one line on what it does),
**SYNOPSIS** (how to call it; what is in `[ ]` may be left out, and `...` means "one or
more"), **DESCRIPTION** with every option, and often **EXAMPLES** and **SEE ALSO**.

On your own computer `man` shows the page one screen at a time: the space bar goes to
the next screen, `/word` searches for a word, `n` jumps to the next match and `q` quits.
Here the terminal has no screen to page on, so the whole page comes at once and you
scroll up to read it.

An option often has a short and a long name: `-p` and `--parents` are the same thing.

---

## Mission: Not in Any Lesson

The admins file their changes on a form that takes file names on one line, split by
commas. Stand where you are and make `ls` list the config files exactly that way.

No lesson has shown how. The answer is in `ls`'s own help.

**Expected result**

The config files' names are on one line, with a comma and a space between them, and
you looked it up in the manual or the help.
