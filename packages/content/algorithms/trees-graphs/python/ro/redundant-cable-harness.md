```py
{{code: cablul_in_plus}}


n, m = map(int, input().split())
cabluri = [list(map(int, input().split())) for i in range(m)]
i = cablul_in_plus(cabluri)
print(cabluri[i][0], cabluri[i][1])
```
