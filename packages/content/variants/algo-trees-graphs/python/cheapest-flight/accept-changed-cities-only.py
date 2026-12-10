# adj[u] lists (v, p) pairs: a flight from u to v that costs p.
def cheapest_flight(adj, s, t, k):
    n = len(adj)
    cost = [-1] * n
    cost[s] = 0
    changed = [s]
    for flight in range(k + 1):
        new_cost = cost[:]
        for u in changed:
            for v, p in adj[u]:
                if new_cost[v] == -1 or cost[u] + p < new_cost[v]:
                    new_cost[v] = cost[u] + p
        changed = [v for v in range(n) if new_cost[v] != cost[v]]
        cost = new_cost
    return cost[t]
