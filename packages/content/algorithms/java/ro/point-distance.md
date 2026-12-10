Creează o clasă **Punct** care păstrează un punct dintr-o grilă ca două numere întregi, `x` și `y`. Clasa trebuie să aibă o metodă `distantaPana(Punct altul)` care returnează distanța în linie dreaptă până la alt punct, ca `double`.

Distanța în linie dreaptă dintre (x1, y1) și (x2, y2) este rădăcina pătrată din `(x2 - x1)² + (y2 - y1)²`.

Citește două puncte și afișează două distanțe între ele:

- distanța în linie dreaptă
- distanța de taxi: cât merge un taxi pe o grilă de străzi, `|x2 - x1| + |y2 - y1|`

### Date de intrare

- Linia 1: două numere întregi x1 și y1 separate printr-un spațiu, primul punct (-10^4 <= x1, y1 <= 10^4)
- Linia 2: două numere întregi x2 și y2 separate printr-un spațiu, al doilea punct (-10^4 <= x2, y2 <= 10^4)

### Rezultat

- Linia 1: distanța în linie dreaptă, rotunjită la 2 zecimale (`String.format("%.2f", d)`)
- Linia 2: distanța de taxi, un număr întreg

### Exemple

```
Intrare:
0 0
3 4

Ieșire:
5.00
7
```

```
Intrare:
2 3
7 5

Ieșire:
5.39
7
```

Distanța în linie dreaptă este rădăcina pătrată din 29, aproximativ 5.385, așa că se rotunjește la 5.39.

```
Intrare:
5 5
5 5

Ieșire:
0.00
0
```

```
Intrare:
-10000 -10000
10000 10000

Ieșire:
28284.27
40000
```
