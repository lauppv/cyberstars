```py
{{code: can_open_all}}


n, m = map(int, input().split())
adj = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
print("true" if can_open_all(adj) else "false")
```
