# adj[u] lists the neighbours of vertex u.
def can_split(adj):
    team = [-1] * len(adj)
    for u in range(len(adj)):
        if team[u] == -1:
            team[u] = 0
        for v in adj[u]:
            if team[v] == -1:
                team[v] = 1 - team[u]
            elif team[v] == team[u]:
                return False
    return True
