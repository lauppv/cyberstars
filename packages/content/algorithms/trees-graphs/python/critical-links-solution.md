```py
# adj[u] lists the neighbours of vertex u.
def critical_links(adj):
    n = len(adj)
    # found[u] is the step at which the search first reaches u, -1 before that
    found = [-1] * n
    # low[u] is the earliest step that u and the vertices below it reach by one edge back up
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
                # nothing below v reaches above it, so u v is the only way in
                if low[v] > found[u]:
                    links.append((u, v))
            else:
                low[u] = min(low[u], found[v])

    visit(0, -1)
    return links
```
