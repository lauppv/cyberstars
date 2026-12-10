Citește o matrice și adună fiecare rând al ei în paralel: pornește **câte un thread pentru fiecare rând**. Fiecare thread adună numerele rândului lui și salvează rezultatul în locul lui dintr-un array comun `sume`. Thread-ul principal le așteaptă pe toate cu `pthread_join`, apoi afișează sumele în ordinea rândurilor.

Aici nu e nevoie de mutex: fiecare thread scrie doar în locul lui, deci două thread-uri nu schimbă niciodată aceeași memorie.

Dă fiecărui thread numărul rândului lui prin ultimul argument al lui `pthread_create`. Folosește pentru asta câte o variabilă proprie pentru fiecare thread (de exemplu un array `ids`), nu o singură variabilă pe care bucla o tot schimbă: un thread poate porni după ce bucla a trecut deja mai departe.

### Date de intrare

- Linia 1: doi întregi `R` și `C` (1 <= R <= 10, 1 <= C <= 1000)
- Următoarele `R` linii: câte `C` întregi, separați prin spații (-10^6 <= x <= 10^6)

### Rezultat

- `R` linii: suma rândului 1, apoi suma rândului 2 și așa mai departe.

### Exemple

```
Intrare:
3 4
1 2 3 4
5 6 7 8
-1 -1 -1 -1
Ieșire:
10
26
-4
```

```
Intrare:
2 1
100
-100
Ieșire:
100
-100
```

```
Intrare:
1 3
0 0 0
Ieșire:
0
```

Folosește **pthread_create** și **pthread_join** din `pthread.h`.
