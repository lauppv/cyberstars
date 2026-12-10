```py
n = int(input())
parti = input().split()

# Numerele de la 1 la n au suma n * (n + 1) / 2.
# Cat ii lipseste listei din aceasta suma este numarul care lipseste.
asteptat = n * (n + 1) // 2

suma = 0
i = 0
while i < len(parti):
    suma = suma + int(parti[i])
    i = i + 1

print(asteptat - suma)
```
