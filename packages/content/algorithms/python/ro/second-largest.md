Având o listă de numere, găsește **a doua cea mai mare** valoare: cel mai mare număr care este mai mic decât maximul.

Dacă maximul apare de mai multe ori, tot contează o singură dată. Pentru `10 10 3 5`, răspunsul este `5`, nu `10`.

### Date de intrare

- Linia 1: un număr întreg `n`, câte numere sunt (2 <= n <= 2·10^4).
- Linia 2: `n` numere întregi separate prin spații, fiecare între -10^9 și 10^9. Lista are cel puțin două valori diferite.

### Rezultat

A doua cea mai mare valoare din listă.

### Exemple

```
Intrare:
5
4 9 2 7 5

Ieșire:
7
```

```
Intrare:
4
10 10 3 5

Ieșire:
5
```

```
Intrare:
3
-1 -5 -3

Ieșire:
-3
```

Numerele pot fi toate negative, așa că nu porni de la `0`.

```
Intrare:
3
3 9 3

Ieșire:
3
```

Și a doua cea mai mare valoare poate apărea de mai multe ori.
