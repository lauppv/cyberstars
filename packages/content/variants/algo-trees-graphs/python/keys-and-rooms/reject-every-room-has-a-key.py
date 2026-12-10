# adj[u] lists the rooms whose keys are in room u.
def can_open_all(adj):
    has_key = [False] * len(adj)
    has_key[0] = True
    for u in range(len(adj)):
        for v in adj[u]:
            has_key[v] = True
    return all(has_key)
