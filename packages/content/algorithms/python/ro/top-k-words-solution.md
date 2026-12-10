```py
cuvinte = input().split()
k = int(input())

# Numaram de cate ori apare fiecare cuvant.
aparitii = {}
for cuvant in cuvinte:
    if cuvant in aparitii:
        aparitii[cuvant] = aparitii[cuvant] + 1
    else:
        aparitii[cuvant] = 1

# Sortam perechi (-aparitii, cuvant). Un numar mai mare de aparitii da un
# -aparitii mai mic, deci vine primul; la egalitate ordinea o da cuvantul,
# alfabetic. Sortarea nu e scopul aici, asa ca folosim sort().
perechi = []
for cuvant in aparitii:
    perechi.append((-aparitii[cuvant], cuvant))
perechi.sort()

i = 0
while i < k:
    print(perechi[i][1])
    i = i + 1
```
