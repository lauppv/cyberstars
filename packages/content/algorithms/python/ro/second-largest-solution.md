```py
n = int(input())
parti = input().split()

numere = []
i = 0
while i < n:
    numere.append(int(parti[i]))
    i = i + 1

# Prima trecere: gasim maximul.
maxim = numere[0]
i = 1
while i < n:
    if numere[i] > maxim:
        maxim = numere[i]
    i = i + 1

# A doua trecere: cel mai mare numar care este mai mic decat maximul.
# None inseamna ca inca nu am gasit unul.
al_doilea = None
i = 0
while i < n:
    if numere[i] < maxim:
        if al_doilea is None or numere[i] > al_doilea:
            al_doilea = numere[i]
    i = i + 1

print(al_doilea)
```
