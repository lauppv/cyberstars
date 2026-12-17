A tool that works on one file is a note. A tool that works on any file you give it is
a tool. What you write after a script's name reaches it as **arguments**:

```bash
bash greet.sh Ana Mihai
```

Inside the script they are numbered:

| Name            | Holds                                               |
| --------------- | --------------------------------------------------- |
| `$1`, `$2`, ... | the first argument, the second, ...                 |
| `$#`            | how many arguments there are                        |
| `$@`            | all of them, each kept apart when written as `"$@"` |
| `$0`            | the script's own name                               |

So `greet.sh` could be:

```bash
echo "Hello, $1"
echo "and hello, $2"
echo "($# names)"
```

Try it in the practice folder below, where `greet.sh` holds those three lines:

```playground
greet
```

```bash
bash greet.sh Ana Mihai
```

```text
Hello, Ana
and hello, Mihai
(2 names)
```

Now give it one name only, `bash greet.sh Ana`: the second line says `and hello, ` with
nothing after it, and the last says `(1 names)`.

An argument that wasn't given is empty, not an error. Quote them as you quote any
variable: `"$1"`.

A common start is to give an argument a name of its own at the top:
`log="$1"`. The rest of the script then reads like the earlier version that used a
fixed value.

---

## Mission: Any Log

`peek.sh` from the last lesson always reads `access.log`. Change it so it works on the
log it is given as its first argument: `bash peek.sh mail.log` prints `== mail.log`,
then the first and the last line of `mail.log`.

**Expected result**

Given any log's name, the script prints `== ` and that name, then the log's first line
and its last.
