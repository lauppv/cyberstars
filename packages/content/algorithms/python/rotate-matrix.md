Read an NxN matrix of integers and **rotate it 90 degrees clockwise**: turn it to the right, like turning a picture on its side.

After the turn, the first column, read from bottom to top, becomes the first row.

### Input

- Line 1: an integer `n`, the size of the matrix (1 <= n <= 150).
- Next `n` lines: each containing `n` space-separated integers between -10^9 and 10^9.

### Output

The rotated matrix: `n` lines, each with `n` integers separated by spaces.

### Examples

```
Input:
3
1 2 3
4 5 6
7 8 9

Output:
7 4 1
8 5 2
9 6 3
```

The first column `1 4 7`, read from bottom to top, is the new first row `7 4 1`.

```
Input:
2
1 2
3 4

Output:
3 1
4 2
```

```
Input:
1
5

Output:
5
```

A 1x1 matrix looks the same after any turn.
