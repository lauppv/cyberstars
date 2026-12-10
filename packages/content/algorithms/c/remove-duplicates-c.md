Read a **sorted** array and remove the repeated values **in place**: keep each value once, at the front of the same array, without making a second array. Then print how many different values there are, and those values.

The array is sorted, so equal values sit next to each other. Use two indices: `read` visits every element, and `write` is where the next new value goes. When `a[read]` is different from the last value you kept, copy it to `a[write]` and move `write` one step. At the end, the first `write` elements are the different values.

### Input

- First line: an integer `N` (1 <= N <= 2·10^4)
- The next `N` lines: one integer per line (-10^9 <= x <= 10^9), in non-decreasing order (each number is greater than or equal to the one before it)

### Output

- Line 1: `K`, the number of different values.
- Line 2: the `K` different values, in the same order, space-separated.

### Examples

```
Input:
6
1
1
2
3
3
3
Output:
3
1 2 3
```

```
Input:
4
5
5
5
5
Output:
1
5
```

All the values are equal, so only one of them stays.

```
Input:
3
-2
0
7
Output:
3
-2 0 7
```

There are no repeated values, so the array stays as it is.
