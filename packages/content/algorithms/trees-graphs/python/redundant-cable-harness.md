```py
{{code: extra_cable}}


n, m = map(int, input().split())
cables = [list(map(int, input().split())) for i in range(m)]
i = extra_cable(cables)
print(cables[i][0], cables[i][1])
```
