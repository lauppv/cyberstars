```py
model = input()
cuvinte = input().split()

respecta = True

if len(model) != len(cuvinte):
    respecta = False
else:
    # Doua dictionare verifica ambele directii:
    # fiecare litera are un cuvant, iar fiecare cuvant are o litera.
    cuvant_pentru = {}
    litera_pentru = {}

    i = 0
    while i < len(model):
        litera = model[i]
        cuvant = cuvinte[i]

        if litera in cuvant_pentru and cuvant_pentru[litera] != cuvant:
            respecta = False
            break
        if cuvant in litera_pentru and litera_pentru[cuvant] != litera:
            respecta = False
            break

        cuvant_pentru[litera] = cuvant
        litera_pentru[cuvant] = litera
        i = i + 1

print(respecta)
```
