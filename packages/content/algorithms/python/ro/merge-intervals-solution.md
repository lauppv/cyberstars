```py
n = int(input())

intervale = []
i = 0
while i < n:
    parti = input().split()
    intervale.append([int(parti[0]), int(parti[1])])
    i = i + 1

# Sortarea dupa inceput pune fiecare interval imediat dupa cele cu care
# se poate suprapune. Sortarea nu e scopul aici, asa ca folosim sort().
intervale.sort()

unite = [intervale[0]]

i = 1
while i < len(intervale):
    inceput = intervale[i][0]
    sfarsit = intervale[i][1]
    ultimul = unite[len(unite) - 1]

    if inceput <= ultimul[1]:
        # Se suprapune cu ultimul interval unit (sau il atinge).
        # Pastram capatul mai mare: noul interval poate fi complet inauntru.
        if sfarsit > ultimul[1]:
            ultimul[1] = sfarsit
    else:
        unite.append([inceput, sfarsit])

    i = i + 1

for interval in unite:
    print(interval[0], interval[1])
```
