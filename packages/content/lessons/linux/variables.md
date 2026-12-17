A value written once at the top of a script and used ten times below can be changed in
one place. That is what a **variable** is for: a name that holds a value.

You give it a value with `=`, with **no spaces** around it:

```bash
folder=reports
```

and read it with `$` in front of the name:

Try both in the practice terminal below: `folder=reports` first, then:

```playground
var
```

```bash
echo "Looking in $folder"
ls "$folder"
```

```text
Looking in reports
february.txt
january.txt
```

The terminal remembers `folder` from one line to the next. `ls` lists the folder's
files in name order. Try `folder = reports` with spaces: `folder: command not found`.

A few rules:

- `folder = reports`, with spaces, doesn't work: bash reads it as a command called
  `folder`.
- Names are letters, digits and `_`, and don't start with a digit. Small letters are
  the habit for your own variables.
- Put `$folder` in double quotes: `"$folder"`. If the value ever has a space, it stays
  one word. Single quotes print `$folder` as it is, without its value.
- When letters follow the name, braces show where it ends: `"${folder}_old"`.

A variable set in a script lives only while the script runs.

---

## Mission: Written Once

Write `.cache-sync/tools/peek.sh`. Run in a folder, it prints a title line
`== access.log`, then the first line of `access.log`, then its last line.

The log's name is written once in the script, in a variable, and every other place
uses the variable.

**Expected result**

In any folder with an `access.log`, the script prints `== access.log`, then that log's
first line, then its last. The name `access.log` appears once in the script.
