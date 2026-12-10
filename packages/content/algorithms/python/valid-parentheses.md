Given a string of brackets, check whether it is **valid**. There are three kinds of brackets: `()`, `[]` and `{}`. A string is valid when:

- every opening bracket is closed by a bracket of the same kind;
- brackets are closed in the right order: the bracket opened last is closed first;
- every closing bracket has an opening bracket before it.

### Input

A single line of 1 to 10^5 characters, each one of `(`, `)`, `[`, `]`, `{`, `}`.

### Output

Print `True` if the string is valid, `False` otherwise.

### Examples

```
Input:  ()[]{}
Output: True
```

```
Input:  ([)]
Output: False
```

Each kind has one opening and one closing bracket, but `[` is opened last and `)` tries to close `(` before it.

```
Input:  {[]}
Output: True
```

Brackets can sit inside other brackets.

```
Input:  ((
Output: False
```

An opening bracket that is never closed makes the string invalid.
