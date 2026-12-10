# adj[u] lists the rooms whose keys are in room u.
def can_open_all(adj):
    opened = [False] * len(adj)

    def visit(u):
        opened[u] = True
        for v in adj[u]:
            if not opened[v]:
                visit(v)

    visit(0)
    return all(opened)
