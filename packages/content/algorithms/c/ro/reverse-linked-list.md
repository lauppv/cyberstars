Citește `N` întregi și pune-i într-o **listă simplu înlănțuită**, în ordinea în care i-ai citit: fiecare nod nou merge la final. Afișează lista. Apoi **inversează** lista și afișeaz-o din nou.

Fă fiecare nod cu `malloc`. Un nod are un câmp `int data` și un pointer `struct Nod *urmator`.

Inversează lista schimbând pointerii `urmator` ai nodurilor. Nu face noduri noi și nu copia valorile într-un array. Parcurge lista cu trei pointeri: `anterior` (pornește ca `NULL`), `curent` (pornește de la cap) și `urmatorul`. La fiecare nod, salvează `curent->urmator` în `urmatorul`, fă `curent->urmator` să arate înapoi spre `anterior`, apoi mută `anterior` și `curent` un pas înainte. Când `curent` este `NULL`, `anterior` este noul cap.

### Date de intrare

- Prima linie: un întreg `N` (1 <= N <= 2·10^4)
- Următoarele `N` linii: câte un număr întreg (-10^9 <= x <= 10^9)

### Rezultat

- Linia 1: lista în ordinea în care au fost citite numerele, separate prin spații.
- Linia 2: lista inversată, separate prin spații.

### Exemple

```
Intrare:
4
1
2
3
4
Ieșire:
1 2 3 4
4 3 2 1
```

```
Intrare:
3
7
-5
7
Ieșire:
7 -5 7
7 -5 7
```

```
Intrare:
1
42
Ieșire:
42
42
```

O listă cu un singur nod rămâne aceeași listă după inversare.
