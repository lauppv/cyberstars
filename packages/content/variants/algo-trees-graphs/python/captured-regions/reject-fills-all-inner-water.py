# grid[r][c] is the cell in row r, column c.
def fill_lakes(grid):
    rows = len(grid)
    cols = len(grid[0])
    for r in range(1, rows - 1):
        for c in range(1, cols - 1):
            if grid[r][c] == ".":
                grid[r][c] = "#"
