def no_repeats(cells):
    digits = [x for x in cells if x != "."]
    return len(digits) == len(set(digits))


def is_valid(grid):
    groups = [list(row) for row in grid]
    groups += [[grid[r][c] for r in range(9)] for c in range(9)]
    for br in range(0, 9, 3):
        for bc in range(0, 9, 3):
            groups.append([grid[r][c] for r in range(br, br + 3) for c in range(bc, bc + 3)])
    return all(no_repeats(g) for g in groups)


print(is_valid([input().strip() for _ in range(9)]))
