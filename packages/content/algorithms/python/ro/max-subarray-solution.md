```py
parti = input().split()

numere = []
for parte in parti:
    numere.append(int(parte))

# curent = cea mai buna suma a unui grup care se termina la numarul curent.
# maxim = cea mai buna suma vazuta pana acum, oriunde in lista.
curent = numere[0]
maxim = numere[0]

i = 1
while i < len(numere):
    # Fie continuam grupul care se termina chiar inainte, fie incepem unul nou aici.
    if curent + numere[i] > numere[i]:
        curent = curent + numere[i]
    else:
        curent = numere[i]

    if curent > maxim:
        maxim = curent
    i = i + 1

print(maxim)
```
