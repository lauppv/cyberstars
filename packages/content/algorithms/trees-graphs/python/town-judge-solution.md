```py
# adj[u] lists the people u trusts.
def find_judge(adj):
    n = len(adj)
    trusted_by = [0] * n
    for u in range(n):
        for v in adj[u]:
            trusted_by[v] += 1
    for v in range(n):
        if len(adj[v]) == 0 and trusted_by[v] == n - 1:
            return v
    return -1
```
