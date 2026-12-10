A map is a grid where `#` is land and `.` is water. An **island** is a group of land cells you can walk between, stepping from a land cell only onto a land cell next to it. The size of an island is the number of cells it has. Print the size of the largest island, or `0` when the map has no land.

### How a grid is written

The first line has the number of rows and the number of columns. Then come the rows, from top to bottom, each on its own line with no spaces. Rows and columns are numbered from `0`. Two cells are next to each other when they share a side: up, down, left or right, never diagonally.

The hidden part of the program already reads the map into the globals `rows`, `cols` and `grid`, where `grid[r][c]` is the cell in row `r`, column `c`, then prints what `largest_island` returns. You write `largest_island`.

### Input

- Line 1: the number of rows and the number of columns, each between 1 and 25.
- The next lines: the map, written with `#` and `.`.

### Output

The number of cells in the largest island.

### Examples

```
Input:
4 5
##..#
#..##
..###
.#...

Output:
6
```

The island on the right has `6` cells. The cell in row `3`, column `1` touches it only at a corner, so it is an island of its own.

```
Input:
3 3
###
#.#
###

Output:
8
```

The `8` cells around the middle are one island.

```
Input:
2 3
...
...

Output:
0
```
