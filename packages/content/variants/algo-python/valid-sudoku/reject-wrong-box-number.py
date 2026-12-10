grid = [input() for _ in range(9)]
rows = [set() for _ in range(9)]
cols = [set() for _ in range(9)]
boxes = [set() for _ in range(9)]
ok = True
for r in range(9):
    for c in range(9):
        d = grid[r][c]
        if d == ".":
            continue
        b = r // 3 + c // 3
        if d in rows[r] or d in cols[c] or d in boxes[b]:
            ok = False
        rows[r].add(d)
        cols[c].add(d)
        boxes[b].add(d)
print(ok)
