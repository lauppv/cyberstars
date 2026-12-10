```py
n = int(input())
parti = input().split()

numere = []
i = 0
while i < n:
    numere.append(int(parti[i]))
    i = i + 1

# Copiem in fata fiecare numar diferit de zero, in ordinea in care il intalnim.
# "scrie" este urmatorul loc liber din fata.
scrie = 0
i = 0
while i < n:
    if numere[i] != 0:
        numere[scrie] = numere[i]
        scrie = scrie + 1
    i = i + 1

# Fiecare loc de dupa numerele diferite de zero primeste un zero.
while scrie < n:
    numere[scrie] = 0
    scrie = scrie + 1

out = ""
i = 0
while i < n:
    out = out + str(numere[i])
    if i < n - 1:
        out = out + " "
    i = i + 1

print(out)
```
