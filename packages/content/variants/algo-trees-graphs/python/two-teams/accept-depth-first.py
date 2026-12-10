# adj[u] lists the neighbours of vertex u.
def can_split(adj):
    team = [-1] * len(adj)

    def visit(u, t):
        team[u] = t
        for v in adj[u]:
            if team[v] == -1:
                if not visit(v, 1 - t):
                    return False
            elif team[v] == t:
                return False
        return True

    for start in range(len(adj)):
        if team[start] == -1 and not visit(start, 0):
            return False
    return True
