Read a matrix of `R` rows and `C` columns and print it **rotated 90 degrees clockwise**.

The sizes are known only when the program runs, so make the matrix with **malloc**: first an array of `R` row pointers (`int **`), then an array of `C` integers for each row. At the end, give all the memory back with **free**: each row first, then the array of row pointers.

After the rotation the matrix has `C` rows and `R` columns. Its first row is the first column of the original matrix, read from the bottom to the top.

### Input

- Line 1: two integers `R` and `C` (1 <= R, C <= 100)
- The next `R` lines: `C` integers each, separated by spaces (-10^9 <= x <= 10^9)

### Output

- `C` lines with `R` integers each, separated by spaces: the rotated matrix.

### Examples

```
Input:
2 3
1 2 3
4 5 6
Output:
4 1
5 2
6 3
```

```
Input:
3 3
1 2 3
4 5 6
7 8 9
Output:
7 4 1
8 5 2
9 6 3
```

```
Input:
1 4
10 20 30 40
Output:
10
20
30
40
```

A single row becomes a single column.
