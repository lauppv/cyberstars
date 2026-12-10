```py
{{code: gaseste_judecator}}


n, m = map(int, input().split())
vecini = [[] for i in range(n)]
for i in range(m):
    u, v = map(int, input().split())
    vecini[u].append(v)
print(gaseste_judecator(vecini))
```
