Având o listă de numere, mută fiecare **zero** la finalul listei. Celelalte numere își păstrează ordinea.

De exemplu, `0 1 0 3 12` devine `1 3 12 0 0`: `1`, `3` și `12` rămân în aceeași ordine, iar cele două zerouri ajung la final.

### Date de intrare

- Linia 1: un număr întreg `n`, câte numere sunt (1 <= n <= 2·10^4).
- Linia 2: `n` numere întregi separate prin spații, fiecare între -10^9 și 10^9.

### Rezultat

Lista după mutare, cu numerele separate prin spații.

### Exemple

```
Intrare:
5
0 1 0 3 12

Ieșire:
1 3 12 0 0
```

```
Intrare:
6
4 -2 0 0 -7 1

Ieșire:
4 -2 -7 1 0 0
```

Numerele negative nu sunt zerouri: își păstrează locul în ordine.

```
Intrare:
3
0 0 0

Ieșire:
0 0 0
```

```
Intrare:
4
5 6 7 8

Ieșire:
5 6 7 8
```

Când nu există zerouri, lista nu se schimbă.
