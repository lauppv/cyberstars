# adj[u] lists the rooms whose keys are in room u.
def can_open_all(adj):
    n = len(adj)
    linked = [[] for u in range(n)]
    for u in range(n):
        for v in adj[u]:
            linked[u].append(v)
            linked[v].append(u)
    opened = [False] * n
    opened[0] = True
    stack = [0]
    while stack:
        u = stack.pop()
        for v in linked[u]:
            if not opened[v]:
                opened[v] = True
                stack.append(v)
    return all(opened)
