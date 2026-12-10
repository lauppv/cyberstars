Implementează algoritmul **selection sort** și arată tabloul după fiecare parcurgere.

Selection sort face N - 1 parcurgeri ale tabloului. La parcurgerea cu numărul i (numărând de la 0), face asta:

1. Găsește cea mai mică valoare de la poziția i până la sfârșitul tabloului. Dacă cea mai mică valoare apare de mai multe ori, o ia pe prima.
2. Interschimbă acea valoare cu valoarea de pe poziția i, chiar și atunci când este aceeași poziție.

După parcurgerea i, primele i + 1 poziții conțin cele mai mici valori, în ordine.

### Date de intrare

- Linia 1: un număr întreg N, numărul de valori (2 <= N <= 200)
- Linia 2: N numere întregi separate prin spații (-10^6 <= fiecare valoare <= 10^6)

### Rezultat

- N - 1 linii: tabloul după fiecare parcurgere, cu valorile separate prin spații

### Exemple

```
Intrare:
5
64 25 12 22 11

Ieșire:
11 25 12 22 64
11 12 25 22 64
11 12 22 25 64
11 12 22 25 64
```

La ultima parcurgere, 25 este deja cea mai mică valoare rămasă, așa că se interschimbă cu ea însăși și nimic nu se schimbă.

```
Intrare:
3
3 1 1

Ieșire:
1 3 1
1 1 3
```

Cea mai mică valoare, 1, apare de două ori. Prima parcurgere îl ia pe primul 1 (poziția 1), așa că tabloul devine `1 3 1`, nu `1 1 3`.

```
Intrare:
2
1 2

Ieșire:
1 2
```

```
Intrare:
4
-1 5 -1 0

Ieșire:
-1 5 -1 0
-1 -1 5 0
-1 -1 0 5
```
