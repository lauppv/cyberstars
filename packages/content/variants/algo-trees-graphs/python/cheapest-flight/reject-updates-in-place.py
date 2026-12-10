# adj[u] lists (v, p) pairs: a flight from u to v that costs p.
def cheapest_flight(adj, s, t, k):
    n = len(adj)
    cost = [-1] * n
    cost[s] = 0
    for flight in range(k + 1):
        for u in range(n):
            if cost[u] == -1:
                continue
            for v, p in adj[u]:
                if cost[v] == -1 or cost[u] + p < cost[v]:
                    cost[v] = cost[u] + p
    return cost[t]
