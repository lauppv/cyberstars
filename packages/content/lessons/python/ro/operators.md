Am văzut deja că putem face adunare cu +. Dar Python știe mult mai mult de atât. Hai să ne uităm mai îndeaproape la ce putem face cu numerele

```py
a = 17
b = 5

print(a + b)   # adunare
print(a - b)   # scadere
print(a * b)   # inmultire
print(a / b)   # impartire
```

Ieșire

```text
22
12
85
3.4
```

Nimic prea nebunesc până acum. `+ - *` se comportă exact ca în matematică. Singurul „interesant" este **/**, fiindcă **17 / 5** dă înapoi **3.4** (un număr cu zecimale), nu 3

Dar dacă vrem doar partea întreagă a împărțirii? 17 / 5 = 3 cu un rest de 2. Avem un operator special pentru asta

```py
a = 17
b = 5
print(a // b)   # impartire intreaga
```

Asta va afișa **3**. Am aruncat restul. **//** se numește **împărțire întreagă**

Și dacă vrem doar restul? Aceeași idee, alt operator

```py
a = 17
b = 5
print(a % b)   # rest (modulo)
```

Asta va afișa **2**. Operatorul **%** ne dă restul împărțirii. Se numește operatorul **modulo**. Nu-ți face griji de nume, doar reține ce face :)

% este extrem de util. De exemplu, cum știm dacă un număr este par? Un număr par este unul care se împarte la 2 fără rest, deci restul lui este 0

```py
print(10 % 2)
print(7 % 2)
```

Asta afișează **0**, apoi **1**. 10 este par, 7 este impar. În lecția următoare, If/Else, vei folosi asta ca programul să decidă singur

Mai există un operator, folosit pentru puteri

```py
print(2 ** 3)   # 2 la puterea 3
```

Asta va afișa **8**, pentru că `2 * 2 * 2 = 8`. Operatorul `**` înseamnă **putere**. Deci `5 ** 2` este **25**, `3 ** 4` este **81**, și așa mai departe

---

Un detaliu foarte important este **ordinea operațiilor**. Python respectă regulile matematicii: înmulțirea și împărțirea se fac înaintea adunării și scăderii

```py
print(2 + 3 * 4)    # 14, nu 20
print((2 + 3) * 4)  # 20
```

Exact ca în matematică, parantezele **()** forțează ce să se facă mai întâi. Când ai dubii, adaugă paranteze. Oricum fac codul mai ușor de citit

---

## Misiune: Panoul de calcul

Stația primește două numere întregi, stocate în `a` și `b`, și trebuie să afișeze rezultatul fiecărei operații. Afișează, câte unul pe linie, în această ordine:

- suma (`a + b`)
- diferența (`a - b`)
- produsul (`a * b`)
- împărțirea (`a / b`)
- împărțirea întreagă (`a // b`)
- restul (`a % b`)
- `a` la puterea `b` (`a ** b`)

**Intrare** (deja setat în partea de sus a codului tău, schimbă valorile ca să testezi):

- `a`, `b`: două numere întregi (poți presupune că `b` nu este 0)

**Exemplu**

Cu valorile de start, `a = 17` și `b = 5`, programul tău ar trebui să afișeze

```text
22
12
85
3.4
3
2
1419857
```
