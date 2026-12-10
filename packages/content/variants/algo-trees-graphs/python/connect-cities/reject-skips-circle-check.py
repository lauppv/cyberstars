# adj[u] lists (v, c) pairs: a road between u and v that costs c.
def connect_cities(adj):
    n = len(adj)
    costs = sorted(c for u in range(n) for v, c in adj[u] if u < v)
    if len(costs) < n - 1:
        return -1
    return sum(costs[: n - 1])
