Run-length encoding is a simple way to make a text shorter. A **run** is a group of the same letter repeated next to each other. Write each run as its letter followed by how many times the letter repeats.

For example, `aaabcc` has three runs: `aaa`, `b` and `cc`, so it becomes `a3b1c2`.

### Input

- Line 1: a string `s` of lowercase letters `a`-`z`, with 1 <= length of `s` <= 10^5.

### Output

The encoded string: for each run, in order, its letter and then its length. A run of one letter still gets its `1`.

### Examples

```
Input:
aaabcc

Output:
a3b1c2
```

```
Input:
wwwwwwwwwwwwb

Output:
w12b1
```

A run can be longer than 9 letters. Print its full length, here `12`.

```
Input:
aabaa

Output:
a2b1a2
```

The same letter can appear in more than one run. Each run is counted on its own.

```
Input:
z

Output:
z1
```
