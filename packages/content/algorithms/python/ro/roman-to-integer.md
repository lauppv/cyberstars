Transformă un **număr roman** într-un număr obișnuit.

Numerele romane folosesc șapte litere:

| Literă | Valoare |
| ------ | ------- |
| `I`    | 1       |
| `V`    | 5       |
| `X`    | 10      |
| `L`    | 50      |
| `C`    | 100     |
| `D`    | 500     |
| `M`    | 1000    |

De obicei literele merg de la valoarea cea mai mare la cea mai mică și le aduni valorile: `XVI` este 10 + 5 + 1 = 16. Dar când o literă mai mică apare **chiar înaintea** uneia mai mari, o scazi: `IV` este 5 - 1 = 4, iar `XC` este 100 - 10 = 90. Există doar șase astfel de perechi: `IV` (4), `IX` (9), `XL` (40), `XC` (90), `CD` (400) și `CM` (900).

### Date de intrare

- O singură linie: un număr roman valid, de 1 până la 15 litere mari din `I V X L C D M`, cu o valoare `x` astfel încât 1 <= x <= 3999.

### Rezultat

Valoarea numărului, ca număr întreg obișnuit.

### Exemple

```
Intrare:
XLII

Ieșire:
42
```

`XL` înseamnă 40, iar `II` înseamnă 2.

```
Intrare:
MMXXVI

Ieșire:
2026
```

```
Intrare:
IX

Ieșire:
9
```

```
Intrare:
CDXLIV

Ieșire:
444
```

`CD` înseamnă 400, `XL` înseamnă 40, iar `IV` înseamnă 4.
