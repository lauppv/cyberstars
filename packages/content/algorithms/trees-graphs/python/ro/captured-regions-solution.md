```py
from collections import deque

# grila[r][c] e celula de pe randul r, coloana c.
def umple_lacurile(grila):
    randuri = len(grila)
    coloane = len(grila[0])
    mare = [[False] * coloane for r in range(randuri)]
    coada = deque()
    # marea pleaca din fiecare celula de apa de pe margine
    for r in range(randuri):
        for c in range(coloane):
            pe_margine = r == 0 or r == randuri - 1 or c == 0 or c == coloane - 1
            if pe_margine and grila[r][c] == ".":
                mare[r][c] = True
                coada.append((r, c))
    while coada:
        cr, cc = coada.popleft()
        for nr, nc in ((cr - 1, cc), (cr + 1, cc), (cr, cc - 1), (cr, cc + 1)):
            if 0 <= nr < randuri and 0 <= nc < coloane:
                if grila[nr][nc] == "." and not mare[nr][nc]:
                    mare[nr][nc] = True
                    coada.append((nr, nc))
    for r in range(randuri):
        for c in range(coloane):
            if grila[r][c] == "." and not mare[r][c]:
                grila[r][c] = "#"
```
