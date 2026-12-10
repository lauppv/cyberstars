# grid[r][c] is the cell in row r, column c.
def sink(grid, r, c):
    if r < 0 or r >= len(grid) or c < 0 or c >= len(grid[0]) or grid[r][c] != "#":
        return 0
    grid[r][c] = "."
    size = 1
    size += sink(grid, r - 1, c)
    size += sink(grid, r + 1, c)
    size += sink(grid, r, c - 1)
    size += sink(grid, r, c + 1)
    return size


def largest_island(grid):
    largest = 0
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c] == "#":
                largest = max(largest, sink(grid, r, c))
    return largest
