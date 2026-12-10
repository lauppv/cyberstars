```py
{{code: legaturi_critice}}


n, m = map(int, input().split())
vecini = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    vecini[u].append(v)
    vecini[v].append(u)
legaturi = sorted((min(u, v), max(u, v)) for u, v in legaturi_critice(vecini))
if legaturi:
    for u, v in legaturi:
        print(u, v)
else:
    print(-1)
```
