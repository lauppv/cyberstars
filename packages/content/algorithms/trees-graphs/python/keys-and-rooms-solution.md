```py
# adj[u] lists the rooms whose keys are in room u.
def can_open_all(adj):
    opened = [False] * len(adj)
    opened[0] = True
    stack = [0]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if not opened[v]:
                opened[v] = True
                stack.append(v)
    return all(opened)
```
