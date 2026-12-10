```py
{{code: cheapest_flight}}


n, m = map(int, input().split())
adj = [[] for i in range(n)]
for i in range(m):
    u, v, p = map(int, input().split())
    adj[u].append((v, p))
s, t, k = map(int, input().split())
print(cheapest_flight(adj, s, t, k))
```
