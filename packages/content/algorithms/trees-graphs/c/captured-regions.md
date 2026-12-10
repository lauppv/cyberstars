A map is a grid where `#` is land and `.` is water. A group of water cells you can swim between, stepping from a water cell only onto a water cell next to it, is a **lake** when none of its cells is on the edge of the map. Water that reaches the edge is part of the sea, so it is not a lake. Turn every lake into land and print the map.

### How a grid is written

The first line has the number of rows and the number of columns. Then come the rows, from top to bottom, each on its own line with no spaces. Rows and columns are numbered from `0`. Two cells are next to each other when they share a side: up, down, left or right, never diagonally.

The hidden part of the program already reads the map into the globals `rows`, `cols` and `grid`, where `grid[r][c]` is the cell in row `r`, column `c`, calls `fill_lakes`, then prints the map. You write `fill_lakes`, which changes the cells right in the grid it gets.

### Input

- Line 1: the number of rows and the number of columns, each between 1 and 25.
- The next lines: the map, written with `#` and `.`.

### Output

The rows of the map after the lakes are filled, one per line.

### Examples

```
Input:
5 6
######
#..#..
#.##.#
####.#
#.####

Output:
######
####..
####.#
####.#
#.####
```

The water in rows `1` and `2` on the left is closed in by land, so it is a lake and becomes land. The water on the right reaches the edge in row `1`, column `5`, and the cell in row `4`, column `1` is on the edge itself, so both stay water.

```
Input:
4 4
####
#.##
##.#
###.

Output:
####
####
####
###.
```

Both water cells inside are lakes. The one in row `2`, column `2` touches the water in the corner of the map only diagonally, and you can't swim diagonally.
