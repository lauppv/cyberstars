Some variables are set before you type anything, and every program you start can read
them: the **environment**. A few you will meet often:

| Variable | Holds                             |
| -------- | --------------------------------- |
| `HOME`   | your home folder                  |
| `PWD`    | the folder you are in             |
| `SHELL`  | your shell's path                 |
| `PATH`   | the folders searched for commands |

`env` lists them all; `echo "$HOME"` prints one. `export NAME=value` makes a variable of
yours part of the environment, so the programs you start see it too.

**PATH** is why `ls` works without its full path: it is a list of folders split by `:`,
and the shell looks through them in order for a program with the name you typed.

Try it in the practice terminal below:

```playground
path
```

```bash
echo "$PATH"
```

```text
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
```

Six folders, searched from left to right. `echo "$HOME"` prints `/home/student`, and
`echo "$SHELL"` prints `/bin/bash`.

To run your own scripts by name, add their folder to the list, keeping what is there:

In the practice terminal below, `~/bin/hello` is a small script, ready to run. Type
`hello` first: `command not found`. Then:

```playground
add
```

```bash
export PATH="$PATH:$HOME/bin"
```

Now `hello` prints `Hello from my own tool`, and `echo "$PATH"` ends in
`:/home/student/bin`.

The change lasts until the terminal closes. Written into `~/.bashrc`, it is made again in
every new terminal.

---

## Mission: Tools by Name

Your scripts live in `~/.cache-sync/tools`, and `look.sh` there is ready to run. Add that
folder to your `PATH`, keeping everything already in it. Then, in Halvenor's logs folder,
run `look.sh` by its name alone.

**Expected result**

`look.sh`, typed alone with no path, ran in the logs folder and printed its list and the
end of the access log.
