```py
# vecini[u] are perechi (v, pret): un zbor din u in v care costa pret.
def cel_mai_ieftin_zbor(vecini, s, t, k):
    n = len(vecini)
    cost = [-1] * n
    cost[s] = 0
    for zbor in range(k + 1):
        cost_nou = cost[:]
        for u in range(n):
            if cost[u] == -1:
                continue
            for v, pret in vecini[u]:
                if cost_nou[v] == -1 or cost[u] + pret < cost_nou[v]:
                    cost_nou[v] = cost[u] + pret
        if cost_nou == cost:
            break
        cost = cost_nou
    return cost[t]
```
