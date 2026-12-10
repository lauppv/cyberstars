```py
{{code: cel_mai_ieftin_zbor}}


n, m = map(int, input().split())
vecini = [[] for i in range(n)]
for i in range(m):
    u, v, pret = map(int, input().split())
    vecini[u].append((v, pret))
s, t, k = map(int, input().split())
print(cel_mai_ieftin_zbor(vecini, s, t, k))
```
