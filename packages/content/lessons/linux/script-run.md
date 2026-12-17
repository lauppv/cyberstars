Real tools are started by their name, not handed to `bash`. Two things make that work:
a first line that says what runs the file, and the permission to run it.

The first line is the **shebang**: `#!` and the path of the program that runs the
rest.

```bash
#!/bin/bash
echo "Files here:"
ls
```

The permission comes from **chmod** (change mode). `+x` adds the right to run
(execute):

```bash
chmod +x hello.sh
```

Now the script starts by its path:

```bash
./hello.sh
```

`./` means "in this folder". Without a path, `hello.sh` alone is looked for in the
places the shell keeps its commands, not in the folder you are in, and isn't found (a
later lesson changes that). Any path works: `~/tools/hello.sh` or
`../tools/hello.sh` too.

Without `+x` the answer is honest: `Permission denied`.

Try it all in the practice folder below, where `hello.sh` has its shebang but no `x`
yet. Run `./hello.sh` first and read the answer, then:

```playground
run
```

```bash
chmod +x hello.sh
./hello.sh
```

```text
Files here:
hello.sh
notes.txt
```

`chmod` printed nothing, and now the script runs by its path. Type `hello.sh` alone,
without `./`: `command not found`.

`ls -l` shows the change: `-rw-r--r--` becomes `-rwxr-xr-x`, an `x` for each kind of
user. The Locked Doors part explains those letters.

### Writing a file here

The file panel beside the terminal opens a file in an editor: click its name, write,
and press Save (Ctrl+S). The panel opens files that exist already, so make an empty one
first with `touch`, then open it.

---

## Mission: A Real Tool

`.cache-sync/tools/look.sh` is there, from the last lesson. Make it a real tool: give
it the line that says bash runs it, and the permission to run.

Then go to Halvenor's logs folder and start it by its path, with nothing in front of
it. Try it once before the permission, to see what Linux says.

**Expected result**

`look.sh` starts by its path, with nothing in front, and does what it did before. Its
first line says that bash runs it.
