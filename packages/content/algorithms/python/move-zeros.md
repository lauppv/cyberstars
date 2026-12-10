Given a list of numbers, move every **zero** to the end of the list. The other numbers keep their order.

For example, `0 1 0 3 12` becomes `1 3 12 0 0`: `1`, `3` and `12` stay in the same order, and the two zeros go to the end.

### Input

- Line 1: an integer `n`, the count of numbers (1 <= n <= 2·10^4).
- Line 2: `n` integers separated by spaces, each between -10^9 and 10^9.

### Output

The list after the move, with the numbers separated by spaces.

### Examples

```
Input:
5
0 1 0 3 12

Output:
1 3 12 0 0
```

```
Input:
6
4 -2 0 0 -7 1

Output:
4 -2 -7 1 0 0
```

Negative numbers are not zeros: they keep their place in the order.

```
Input:
3
0 0 0

Output:
0 0 0
```

```
Input:
4
5 6 7 8

Output:
5 6 7 8
```

When there are no zeros, the list does not change.
