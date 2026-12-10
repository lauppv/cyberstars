Afișează un rând din **triunghiul lui Pascal**.

Triunghiul începe cu un rând care conține un singur `1`. Fiecare rând următor începe și se termină cu `1`, iar fiecare număr dintre ele este suma celor două numere aflate chiar deasupra lui:

```
rândul 1:        1
rândul 2:       1 1
rândul 3:      1 2 1
rândul 4:     1 3 3 1
rândul 5:    1 4 6 4 1
```

Având `n`, afișează rândul `n`.

### Date de intrare

- Un singur număr întreg `n` (1 <= n <= 30).

### Rezultat

Numerele de pe rândul `n`, separate prin spații.

### Exemple

```
Intrare:
5

Ieșire:
1 4 6 4 1
```

```
Intrare:
1

Ieșire:
1
```

Rândul 1 este doar un singur `1`.

```
Intrare:
6

Ieșire:
1 5 10 10 5 1
```

`5` este `1 + 4`, iar `10` este `4 + 6`, din rândul 5 de deasupra.
