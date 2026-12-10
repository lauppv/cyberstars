```py
from collections import deque

# grid[r][c] is the cell in row r, column c.
def fill_lakes(grid):
    rows = len(grid)
    cols = len(grid[0])
    sea = [[False] * cols for r in range(rows)]
    queue = deque()
    # the sea starts from every water cell on the edge
    for r in range(rows):
        for c in range(cols):
            on_edge = r == 0 or r == rows - 1 or c == 0 or c == cols - 1
            if on_edge and grid[r][c] == ".":
                sea[r][c] = True
                queue.append((r, c))
    while queue:
        cr, cc = queue.popleft()
        for nr, nc in ((cr - 1, cc), (cr + 1, cc), (cr, cc - 1), (cr, cc + 1)):
            if 0 <= nr < rows and 0 <= nc < cols:
                if grid[nr][nc] == "." and not sea[nr][nc]:
                    sea[nr][nc] = True
                    queue.append((nr, nc))
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "." and not sea[r][c]:
                grid[r][c] = "#"
```
