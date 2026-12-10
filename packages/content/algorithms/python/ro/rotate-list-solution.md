```py
n = int(input())
parti = input().split()
k = int(input())

numere = []
i = 0
while i < n:
    numere.append(int(parti[i]))
    i = i + 1

# La fiecare n pasi lista ajunge din nou cum era la inceput,
# deci conteaza doar restul impartirii lui k la n.
k = k % n

# Dupa k pasi, ultimele k numere ajung in fata.
# Numarul de pe pozitia i se muta pe pozitia (i + k) % n.
rezultat = [0] * n
i = 0
while i < n:
    rezultat[(i + k) % n] = numere[i]
    i = i + 1

out = ""
i = 0
while i < n:
    out = out + str(rezultat[i])
    if i < n - 1:
        out = out + " "
    i = i + 1

print(out)
```
