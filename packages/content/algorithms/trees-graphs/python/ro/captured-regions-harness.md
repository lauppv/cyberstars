```py
{{code: umple_lacurile}}


randuri, coloane = map(int, input().split())
grila = [list(input()) for r in range(randuri)]
umple_lacurile(grila)
for rand in grila:
    print("".join(rand))
```
