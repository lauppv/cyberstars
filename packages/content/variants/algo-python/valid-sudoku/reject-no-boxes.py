grid = [input() for _ in range(9)]
ok = True
for i in range(9):
    row = [x for x in grid[i] if x != "."]
    col = [grid[r][i] for r in range(9) if grid[r][i] != "."]
    if len(row) != len(set(row)) or len(col) != len(set(col)):
        ok = False
print(ok)
