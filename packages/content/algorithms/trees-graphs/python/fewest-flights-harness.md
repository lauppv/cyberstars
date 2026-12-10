```py
{{code: fewest_flights}}


n, m = map(int, input().split())
adj = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
s, t = map(int, input().split())
print(fewest_flights(adj, s, t))
```
