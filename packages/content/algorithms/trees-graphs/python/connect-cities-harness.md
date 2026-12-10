```py
{{code: connect_cities}}


n, m = map(int, input().split())
adj = [[] for i in range(n)]
for i in range(m):
    u, v, c = map(int, input().split())
    adj[u].append((v, c))
    adj[v].append((u, c))
print(connect_cities(adj))
```
