grid = [input() for _ in range(9)]
ok = True
for i in range(9):
    row = list(grid[i])
    col = [grid[r][i] for r in range(9)]
    box = [grid[r][c] for r in range(i // 3 * 3, i // 3 * 3 + 3) for c in range(i % 3 * 3, i % 3 * 3 + 3)]
    for group in (row, col, box):
        if len(group) != len(set(group)):
            ok = False
print(ok)
