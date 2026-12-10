```py
from collections import deque

# vecini[u] are vecinii nodului u.
def se_pot_imparti(vecini):
    echipa = [-1] * len(vecini)
    for start in range(len(vecini)):
        if echipa[start] != -1:
            continue
        echipa[start] = 0
        coada = deque([start])
        while coada:
            u = coada.popleft()
            for v in vecini[u]:
                if echipa[v] == -1:
                    echipa[v] = 1 - echipa[u]
                    coada.append(v)
                elif echipa[v] == echipa[u]:
                    return False
    return True
```
