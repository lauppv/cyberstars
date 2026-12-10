```py
{{code: ordinea_literelor}}


n = int(input())
cuvinte = [input() for i in range(n)]
ordine = ordinea_literelor(cuvinte)
print(ordine if ordine else -1)
```
