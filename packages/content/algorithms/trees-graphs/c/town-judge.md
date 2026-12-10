A town has `n` people, numbered from `0` to `n - 1`, and some of them trust others. The **town judge** is the one person who trusts nobody and whom everybody else trusts. Print the number of the judge, or `-1` if the town has no judge. There can't be two judges, since each one would have to trust the other.

### How the trust is written

The first line has the number of people `n` and the number of lines `m`. Then come `m` lines, one `u v` each, which says that `u` trusts `v`. This is a directed graph: each line is an edge from `u` to `v`, and it works only that way, so `v` doesn't trust `u` unless another line says so.

```
0 --> 2 <-- 1
```

These are the lines of the first example below: `0` trusts `2`, and `1` trusts `2`.

The hidden part of the program already reads the lines into the global arrays `adj` and `count`, where `adj[u][0]` to `adj[u][count[u] - 1]` are the people `u` trusts, then prints what `find_judge` returns. You write `find_judge`.

### Input

- Line 1: `n` and `m`. There are between 1 and 500 people and at most 2000 lines.
- The next `m` lines: who trusts whom. Nobody trusts themselves, and no line is written twice.

### Output

The number of the judge, or `-1`.

### Examples

```
Input:
3 2
0 2
1 2

Output:
2
```

`2` trusts nobody, and both other people trust `2`.

```
Input:
3 3
0 2
1 2
2 0

Output:
-1
```

Everybody else trusts `2`, but `2` trusts `0`, so `2` isn't the judge. Nobody else is trusted by everybody.

```
Input:
1 0

Output:
0
```

Person `0` is alone: they trust nobody, and there is nobody else who has to trust them.
