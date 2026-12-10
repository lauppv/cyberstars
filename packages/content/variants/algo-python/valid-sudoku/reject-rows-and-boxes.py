grid = [input() for _ in range(9)]
ok = True
for i in range(9):
    row = [x for x in grid[i] if x != "."]
    box = [grid[r][c] for r in range(i // 3 * 3, i // 3 * 3 + 3) for c in range(i % 3 * 3, i % 3 * 3 + 3) if grid[r][c] != "."]
    if len(row) != len(set(row)) or len(box) != len(set(box)):
        ok = False
print(ok)
