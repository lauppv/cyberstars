```py
# vecini[u] are oamenii in care are incredere u.
def gaseste_judecator(vecini):
    n = len(vecini)
    incredere_primita = [0] * n
    for u in range(n):
        for v in vecini[u]:
            incredere_primita[v] += 1
    for v in range(n):
        if len(vecini[v]) == 0 and incredere_primita[v] == n - 1:
            return v
    return -1
```
