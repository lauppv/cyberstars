# grid[r][c] is the cell in row r, column c.
def flow(grid, sea, r, c):
    if r < 0 or r >= len(grid) or c < 0 or c >= len(grid[0]):
        return
    if grid[r][c] != "." or sea[r][c]:
        return
    sea[r][c] = True
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            flow(grid, sea, r + dr, c + dc)


def fill_lakes(grid):
    rows = len(grid)
    cols = len(grid[0])
    sea = [[False] * cols for r in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if r == 0 or r == rows - 1 or c == 0 or c == cols - 1:
                flow(grid, sea, r, c)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "." and not sea[r][c]:
                grid[r][c] = "#"
