```py
# adj[u] lists (v, p) pairs: a flight from u to v that costs p.
def cheapest_flight(adj, s, t, k):
    n = len(adj)
    cost = [-1] * n
    cost[s] = 0
    for flight in range(k + 1):
        new_cost = cost[:]
        for u in range(n):
            if cost[u] == -1:
                continue
            for v, p in adj[u]:
                if new_cost[v] == -1 or cost[u] + p < new_cost[v]:
                    new_cost[v] = cost[u] + p
        if new_cost == cost:
            break
        cost = new_cost
    return cost[t]
```
