A long command you type every day deserves a short name. **alias** gives it one:

Try it in the practice folder below:

```playground
alias
```

```bash
alias ll='ls -l'
```

Now `ll` runs `ls -l`, and anything you type after it is added: `ll photos` runs
`ls -l photos`:

```text
total 4
-rw-r--r-- 1 student student 4 Mar  2  2026 beach.jpg
```

Try the table on it: `type ll` says ``ll is aliased to `ls -l'``, and after `unalias ll`,
`ll`is`command not found` again.

| Command      | Does                                                       |
| ------------ | ---------------------------------------------------------- |
| `alias`      | lists every alias                                          |
| `alias ll`   | shows what `ll` stands for                                 |
| `unalias ll` | removes it                                                 |
| `type ll`    | says whether a name is an alias, a program or part of bash |

Put the command in single quotes, so it is kept as written. No spaces around `=`, as with
variables.

An alias lasts until the terminal closes. The ones you want every day go into
`~/.bashrc`, one `alias` line each.

---

## Mission: Newest First

When you open the case folder, you always want to see the files newest first. Make an
alias `lt` that lists just the names, the most recently changed file at the top. Then use
it in `~/.cache-sync/proof`.

**Expected result**

The alias `lt` lists the names in the folder it is run in, newest first, and you ran it in
`.cache-sync/proof`.
