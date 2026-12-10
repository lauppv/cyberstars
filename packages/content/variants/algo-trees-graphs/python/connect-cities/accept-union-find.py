# adj[u] lists (v, c) pairs: a road between u and v that costs c.
def connect_cities(adj):
    n = len(adj)
    roads = sorted((c, u, v) for u in range(n) for v, c in adj[u] if u < v)
    parent = list(range(n))

    def find(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    total = 0
    built = 0
    for c, u, v in roads:
        a = find(u)
        b = find(v)
        if a != b:
            parent[a] = b
            total += c
            built += 1
    if built < n - 1:
        return -1
    return total
