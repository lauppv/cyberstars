Având o listă de numere, verifică dacă este **sortată crescător**: fiecare număr este mai mare sau egal cu numărul dinaintea lui.

### Date de intrare

- Linia 1: un număr întreg `n`, câte numere sunt (1 <= n <= 2·10^4).
- Linia 2: `n` numere întregi separate prin spații, fiecare între -10^9 și 10^9.

### Rezultat

Afișează `True` dacă lista este sortată crescător, `False` altfel.

### Exemple

```
Intrare:
5
1 2 2 4 9

Ieșire:
True
```

Două numere egale unul lângă altul sunt în regulă: `2 2` este tot în ordine.

```
Intrare:
4
3 1 2 5

Ieșire:
False
```

```
Intrare:
1
7

Ieșire:
True
```

O listă cu un singur număr este mereu sortată.

```
Intrare:
3
2 10 100

Ieșire:
True
```

Compară numerele, nu textul: ca text, `"10"` vine înaintea lui `"2"`, dar numărul 10 este mai mare decât 2.
