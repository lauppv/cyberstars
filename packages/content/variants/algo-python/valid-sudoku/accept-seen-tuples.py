grid = [input() for _ in range(9)]
seen = set()
ok = True
for r in range(9):
    for c in range(9):
        d = grid[r][c]
        if d == ".":
            continue
        keys = {("row", r, d), ("col", c, d), ("box", r // 3, c // 3, d)}
        if seen & keys:
            ok = False
        seen |= keys
print(ok)
