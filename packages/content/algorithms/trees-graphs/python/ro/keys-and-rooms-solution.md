```py
# vecini[u] are camerele ale caror chei sunt in camera u.
def pot_deschide_toate(vecini):
    deschisa = [False] * len(vecini)
    deschisa[0] = True
    stiva = [0]
    while stiva:
        u = stiva.pop()
        for v in vecini[u]:
            if not deschisa[v]:
                deschisa[v] = True
                stiva.append(v)
    return all(deschisa)
```
