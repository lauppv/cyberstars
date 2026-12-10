```py
tabla = []
i = 0
while i < 9:
    tabla.append(input().strip())
    i = i + 1

# O lista de 9 multimi pentru randuri, una pentru coloane si una pentru
# patrate. Fiecare multime tine cifrele pe care le-am vazut deja acolo.
randuri = []
coloane = []
patrate = []
i = 0
while i < 9:
    randuri.append(set())
    coloane.append(set())
    patrate.append(set())
    i = i + 1

valida = True

r = 0
while r < 9:
    c = 0
    while c < 9:
        cifra = tabla[r][c]
        if cifra != ".":
            # Patratele sunt numerotate de la 0 la 8, de la stanga la dreapta,
            # apoi de sus in jos.
            patrat = (r // 3) * 3 + c // 3
            if cifra in randuri[r] or cifra in coloane[c] or cifra in patrate[patrat]:
                valida = False
            randuri[r].add(cifra)
            coloane[c].add(cifra)
            patrate[patrat].add(cifra)
        c = c + 1
    r = r + 1

print(valida)
```
