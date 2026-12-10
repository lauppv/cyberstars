```py
s = input().strip()

# Tinem o "fereastra" de caractere fara repetari: incepe la `inceput`
# si se termina la indicele curent. Pentru fiecare caracter retinem
# ultimul indice la care l-am vazut.
ultima_pozitie = {}
inceput = 0
maxim = 0

i = 0
while i < len(s):
    c = s[i]

    # Daca am vazut caracterul in fereastra, fereastra trebuie sa inceapa
    # imediat dupa pozitia veche. Nu mutam niciodata `inceput` inapoi.
    if c in ultima_pozitie and ultima_pozitie[c] >= inceput:
        inceput = ultima_pozitie[c] + 1

    ultima_pozitie[c] = i

    lungime = i - inceput + 1
    if lungime > maxim:
        maxim = lungime

    i = i + 1

print(maxim)
```
