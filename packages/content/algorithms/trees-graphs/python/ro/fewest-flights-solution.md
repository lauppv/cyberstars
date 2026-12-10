```py
from collections import deque

# vecini[u] are orasele in care poti zbura din u.
def cele_mai_putine_zboruri(vecini, s, t):
    zboruri = [-1] * len(vecini)
    zboruri[s] = 0
    coada = deque([s])
    while coada:
        u = coada.popleft()
        for v in vecini[u]:
            if zboruri[v] == -1:
                zboruri[v] = zboruri[u] + 1
                coada.append(v)
    return zboruri[t]
```
