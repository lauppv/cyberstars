Given a list of intervals, **merge every group of intervals that overlap** and print the result.

An interval `a b` holds every number from `a` to `b`, both ends included. Two intervals overlap when they share at least one number, so `1 3` and `3 5` also merge, into `1 5`.

### Input

- Line 1: an integer `n`, the number of intervals (1 <= n <= 10^4).
- Next `n` lines: two integers `a b` separated by a space, with 0 <= a <= b <= 10^9. The intervals can come in any order.

### Output

The merged intervals, one per line, as `a b`, ordered by their start from smallest to largest. No two printed intervals overlap.

### Examples

```
Input:
4
1 3
2 6
8 10
15 18

Output:
1 6
8 10
15 18
```

`1 3` and `2 6` share the numbers 2 and 3, so they become `1 6`.

```
Input:
2
1 4
4 5

Output:
1 5
```

Intervals that only touch at one end still overlap: both hold the number 4.

```
Input:
3
8 9
1 10
2 3

Output:
1 10
```

The intervals do not come in order, and `1 10` holds both of the others.
