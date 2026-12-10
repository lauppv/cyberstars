```py
{{code: cele_mai_putine_zboruri}}


n, m = map(int, input().split())
vecini = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    vecini[u].append(v)
s, t = map(int, input().split())
print(cele_mai_putine_zboruri(vecini, s, t))
```
