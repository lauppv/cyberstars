# adj[u] lists the people u trusts.
def find_judge(adj):
    for v in range(len(adj)):
        if len(adj[v]) == 0:
            return v
    return -1
