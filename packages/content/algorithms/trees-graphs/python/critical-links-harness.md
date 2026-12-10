```py
{{code: critical_links}}


n, m = map(int, input().split())
adj = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)
links = sorted((min(u, v), max(u, v)) for u, v in critical_links(adj))
if links:
    for u, v in links:
        print(u, v)
else:
    print(-1)
```
