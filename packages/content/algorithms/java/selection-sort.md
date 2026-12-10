Implement the **selection sort** algorithm and show the array after each of its passes.

Selection sort makes N - 1 passes over the array. In pass number i (counting from 0), it does this:

1. It finds the smallest value from position i to the end of the array. If the smallest value appears more than once, it takes the first one.
2. It swaps that value with the value at position i, even when they are the same position.

After pass i, the first i + 1 positions hold the smallest values, in order.

### Input

- Line 1: an integer N, the number of values (2 <= N <= 200)
- Line 2: N integers separated by spaces (-10^6 <= each value <= 10^6)

### Output

- N - 1 lines: the array after each pass, with the values separated by spaces

### Examples

```
Input:
5
64 25 12 22 11

Output:
11 25 12 22 64
11 12 25 22 64
11 12 22 25 64
11 12 22 25 64
```

In the last pass, 25 is already the smallest value left, so it swaps with itself and nothing changes.

```
Input:
3
3 1 1

Output:
1 3 1
1 1 3
```

The smallest value, 1, appears twice. The first pass takes the first 1 (position 1), so the array becomes `1 3 1`, not `1 1 3`.

```
Input:
2
1 2

Output:
1 2
```

```
Input:
4
-1 5 -1 0

Output:
-1 5 -1 0
-1 -1 5 0
-1 -1 0 5
```
