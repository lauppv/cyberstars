A sudoku board has 9 rows and 9 columns, and it is split into nine **3x3 boxes**. Some cells hold a digit from 1 to 9, and the others are empty.

Check whether the board is **valid**: no digit appears twice in the same row, in the same column, or in the same 3x3 box. Check only the filled cells. The board does not need to be complete, and you do not need to check whether it can be solved.

### Input

- 9 lines, each with exactly 9 characters and no spaces. Each character is a digit from `1` to `9`, or `.` for an empty cell.

### Output

Print `True` if the board is valid, `False` otherwise.

### Examples

```
Input:
......71.
....17.46
1...4..9.
.....6...
...4.86.9
......8.4
29.3....5
8.356..27
..57.91..

Output:
True
```

```
Input:
.....471.
....17.46
1...4..9.
.....6...
...4.86.9
......8.4
29.3....5
8.356..27
..57.91..

Output:
False
```

The new `4` on the first line is not in the same row or column as another `4`, but the top middle box now holds two of them.

```
Input:
2.....71.
....17.46
1...4..9.
.....6...
...4.86.9
......8.4
29.3....5
8.356..27
..57.91..

Output:
False
```

The first column now holds two `2`s.
