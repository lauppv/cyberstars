```py
n = int(input())

# Citim n randuri, fiecare cu n numere.
matrice = []
i = 0
while i < n:
    parti = input().split()
    rand = []
    j = 0
    while j < n:
        rand.append(int(parti[j]))
        j = j + 1
    matrice.append(rand)
    i = i + 1

# Randul r al rezultatului este coloana r a matricei, citita de jos in sus.
# Deci celula de pe randul r, coloana c ia valoarea matrice[n - 1 - c][r].
r = 0
while r < n:
    linie = ""
    c = 0
    while c < n:
        linie = linie + str(matrice[n - 1 - c][r])
        if c < n - 1:
            linie = linie + " "
        c = c + 1
    print(linie)
    r = r + 1
```
