Având o listă de intervale, **unește fiecare grup de intervale care se suprapun** și afișează rezultatul.

Un interval `a b` conține toate numerele de la `a` la `b`, inclusiv capetele. Două intervale se suprapun când au cel puțin un număr comun, deci și `1 3` cu `3 5` se unesc, în `1 5`.

### Date de intrare

- Linia 1: un număr întreg `n`, numărul de intervale (1 <= n <= 10^4).
- Următoarele `n` linii: două numere întregi `a b` separate printr-un spațiu, cu 0 <= a <= b <= 10^9. Intervalele pot veni în orice ordine.

### Rezultat

Intervalele unite, câte unul pe linie, ca `a b`, ordonate după început, de la cel mai mic la cel mai mare. Niciun interval afișat nu se suprapune cu altul.

### Exemple

```
Intrare:
4
1 3
2 6
8 10
15 18

Ieșire:
1 6
8 10
15 18
```

`1 3` și `2 6` au în comun numerele 2 și 3, deci devin `1 6`.

```
Intrare:
2
1 4
4 5

Ieșire:
1 5
```

Intervalele care se ating doar la un capăt tot se suprapun: amândouă conțin numărul 4.

```
Intrare:
3
8 9
1 10
2 3

Ieșire:
1 10
```

Intervalele nu vin în ordine, iar `1 10` le conține pe celelalte două.
