# cables[i] is the cable on line i, a pair [u, v].
def extra_cable(cables):
    n = len(cables)
    adj = [[] for v in range(n)]
    for u, v in cables:
        adj[u].append(v)
        adj[v].append(u)
    degree = [len(adj[v]) for v in range(n)]
    removed = [False] * n
    leaves = [v for v in range(n) if degree[v] == 1]
    while leaves:
        u = leaves.pop()
        removed[u] = True
        for v in adj[u]:
            if not removed[v]:
                degree[v] -= 1
                if degree[v] == 1:
                    leaves.append(v)
    # what is left is the circle
    for i in range(n - 1, -1, -1):
        u, v = cables[i]
        if not removed[u] and not removed[v]:
            return i
    return -1
