```python
DIRS = {'nord': (-1, 0), 'sud': (1, 0), 'est': (0, 1), 'vest': (0, -1)}

rows, cols, steps = [int(x) for x in input().split()]
wind = input().split()[1]
forest = [list(input().strip()) for _ in range(rows)]


def show(g):
    for row in g:
        print(''.join(row))


def count(g, ch):
    return sum(row.count(ch) for row in g)


def inside(r, c):
    return 0 <= r < rows and 0 <= c < cols


def how_many(n, one, many):
    if n == 1:
        return f'1 {one}'
    if n % 100 >= 20 or (n >= 100 and n % 100 == 0):
        return f'{n} de {many}'
    return f'{n} {many}'


def step(g):
    new = [row[:] for row in g]
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == 'F':
                new[r][c] = 'x'
            elif g[r][c] == 'C':
                catches = any(inside(r + dr, c + dc) and g[r + dr][c + dc] == 'F' for dr, dc in DIRS.values())
                if wind in DIRS and not catches:
                    dr, dc = DIRS[wind]
                    # focul de la doua casute in directia din care bate vantul sare peste casuta dintre ele, daca nu e apa
                    sr, sc = r - 2 * dr, c - 2 * dc
                    mr, mc = r - dr, c - dc
                    if inside(sr, sc) and g[sr][sc] == 'F' and g[mr][mc] != '#':
                        catches = True
                if catches:
                    new[r][c] = 'F'
    return new


trees = count(forest, 'C') + count(forest, 'F')
print(f'Padure {rows}x{cols}, {how_many(trees, "copac", "copaci")}, vant: {wind}')
show(forest)
out_at = None
for s in range(1, steps + 1):
    if count(forest, 'F') == 0:
        break
    forest = step(forest)
    print()
    print(f'Pasul {s}')
    show(forest)
    if count(forest, 'F') == 0:
        out_at = s
        break
print()
burned = count(forest, 'x') + count(forest, 'F')
standing = count(forest, 'C')
print(f'Arsi: {burned} din {trees} ({round(burned * 100 / trees) if trees else 0}%)')
print(f'In picioare: {standing}')
if out_at:
    print(f'Focul s-a stins dupa {how_many(out_at, "pas", "pasi")}')
elif count(forest, 'F'):
    print(f'Inca arde dupa {how_many(steps, "pas", "pasi")}')
else:
    print('Nu a fost niciun foc')
```
