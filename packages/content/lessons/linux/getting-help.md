Nobody remembers every option of every command. People who work in a terminal look
them up many times a day, and Linux keeps the answers on the machine itself.

Most commands print a short summary of their options with `--help`:

Try it in the practice terminal below:

```playground
help
```

```bash
mkdir --help
```

```text
Usage: mkdir [OPTION]... DIRECTORY...
Create the DIRECTORY(ies), if they do not already exist.

Mandatory arguments to long options are mandatory for short options too.
  -m, --mode=MODE   set file mode (as in chmod), not a=rwx - umask
  -p, --parents     no error if existing, make parent directories as needed,
                    with their file modes unaffected by any -m option.
  -v, --verbose     print a message for each created directory
...
```

These are its first lines. `Usage` shows how to call it, then each option gets a line:
its short name, its long name and what it does. Find `-p`: its long name is
`--parents`.

The long version is the **manual**, opened with **man** and the command's name:

```playground
manual
```

```bash
man mkdir
```

```text
MKDIR(1)                         User Commands                        MKDIR(1)

NAME
       mkdir - make directories

SYNOPSIS
       mkdir [OPTION]... DIRECTORY...
...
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
