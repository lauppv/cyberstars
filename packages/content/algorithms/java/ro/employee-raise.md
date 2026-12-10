Creează o clasă **Angajat** care păstrează un nume și un salariu (un număr întreg). Clasa trebuie să aibă o metodă `mareste(int procent)` care mărește salariul cu acel procent.

Salariul nou este `salariu * (100 + procent) / 100`, rotunjit în jos la un număr întreg. De exemplu, 999 cu o mărire de 10% înseamnă 1098.9, așa că salariul nou este 1098.

Citește o listă de angajați și un procent. Dă-i fiecărui angajat mărirea, apoi afișează fiecare angajat cu salariul nou.

### Date de intrare

- Linia 1: un număr întreg N, numărul de angajați (1 <= N <= 100)
- Următoarele N linii: un nume și un salariu separate printr-un spațiu. Numele are între 1 și 20 de litere englezești, iar salariul este un număr întreg (1 <= salariu <= 10^6)
- Ultima linie: un număr întreg P, mărirea în procente (0 <= P <= 100)

### Rezultat

- N linii, în aceeași ordine ca la intrare: numele și salariul nou, separate printr-un spațiu

### Exemple

```
Intrare:
3
Emma 1000
Brian 2500
Chloe 999
10

Ieșire:
Emma 1100
Brian 2750
Chloe 1098
```

```
Intrare:
1
Omar 50000
0

Ieșire:
Omar 50000
```

O mărire de 0% nu schimbă salariul.

```
Intrare:
2
Lucas 1
Mia 1000000
100

Ieșire:
Lucas 2
Mia 2000000
```

```
Intrare:
1
Noah 199
50

Ieșire:
Noah 298
```

199 cu o mărire de 50% înseamnă 298.5, iar rotunjirea în jos dă 298, nu 299.
