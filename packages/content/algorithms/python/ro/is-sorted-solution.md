```py
n = int(input())
parti = input().split()

numere = []
i = 0
while i < n:
    numere.append(int(parti[i]))
    i = i + 1

# Comparam fiecare numar cu cel dinaintea lui.
# Un singur numar mai mic decat vecinul din stanga strica ordinea.
este_sortata = True
i = 1
while i < n:
    if numere[i] < numere[i - 1]:
        este_sortata = False
        break
    i = i + 1

print(este_sortata)
```
