```py
{{code: se_pot_imparti}}


n, m = map(int, input().split())
vecini = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    vecini[u].append(v)
    vecini[v].append(u)
print("true" if se_pot_imparti(vecini) else "false")
```
