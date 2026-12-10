# adj[u] lists the neighbours of vertex u.
def critical_links(adj):
    n = len(adj)
    found = [-1] * n
    low = [0] * n
    links = []
    step = 0

    def visit(u, parent):
        nonlocal step
        found[u] = step
        low[u] = step
        step += 1
        for v in adj[u]:
            if v == parent:
                continue
            if found[v] == -1:
                visit(v, u)
                low[u] = min(low[u], low[v])
                if low[v] >= found[u]:
                    links.append((u, v))
            else:
                low[u] = min(low[u], found[v])

    visit(0, -1)
    return links
