Citește o matrice NxN de numere întregi și **rotește-o cu 90 de grade în sensul acelor de ceasornic**: întoarce-o spre dreapta, ca pe o poză pusă pe o parte.

După rotire, prima coloană, citită de jos în sus, devine primul rând.

### Date de intrare

- Linia 1: un număr întreg `n`, dimensiunea matricei (1 <= n <= 150).
- Următoarele `n` linii: fiecare conținând `n` numere întregi separate prin spații, între -10^9 și 10^9.

### Rezultat

Matricea rotită: `n` linii, fiecare cu `n` numere întregi separate prin spații.

### Exemple

```
Intrare:
3
1 2 3
4 5 6
7 8 9

Ieșire:
7 4 1
8 5 2
9 6 3
```

Prima coloană `1 4 7`, citită de jos în sus, este noul prim rând `7 4 1`.

```
Intrare:
2
1 2
3 4

Ieșire:
3 1
4 2
```

```
Intrare:
1
5

Ieșire:
5
```

O matrice 1x1 arată la fel după orice rotire.
