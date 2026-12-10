# grid[r][c] is the cell in row r, column c.
def fill_lakes(grid):
    rows = len(grid)
    cols = len(grid[0])
    seen = [[False] * cols for r in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "." or seen[r][c]:
                continue
            seen[r][c] = True
            group = [(r, c)]
            i = 0
            while i < len(group):
                cr, cc = group[i]
                i += 1
                for nr, nc in ((cr - 1, cc), (cr + 1, cc), (cr, cc - 1), (cr, cc + 1)):
                    if 0 <= nr < rows and 0 <= nc < cols:
                        if grid[nr][nc] == "." and not seen[nr][nc]:
                            seen[nr][nc] = True
                            group.append((nr, nc))
            touches_edge = False
            for cr, cc in group:
                if cr == 0 or cr == rows - 1 or cc == 0 or cc == cols - 1:
                    touches_edge = True
            if not touches_edge:
                for cr, cc in group:
                    grid[cr][cc] = "#"
