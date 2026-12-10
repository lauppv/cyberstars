```py
{{code: pot_deschide_toate}}


n, m = map(int, input().split())
vecini = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    vecini[u].append(v)
print("true" if pot_deschide_toate(vecini) else "false")
```
