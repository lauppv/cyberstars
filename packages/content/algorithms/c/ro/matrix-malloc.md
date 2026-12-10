Citește o matrice cu `R` rânduri și `C` coloane și afișeaz-o **rotită cu 90 de grade în sensul acelor de ceasornic**.

Dimensiunile se știu doar când rulează programul, așa că fă matricea cu **malloc**: mai întâi un array de `R` pointeri la rânduri (`int **`), apoi câte un array de `C` întregi pentru fiecare rând. La final, eliberează toată memoria cu **free**: întâi fiecare rând, apoi array-ul de pointeri.

După rotire, matricea are `C` rânduri și `R` coloane. Primul ei rând este prima coloană a matricei inițiale, citită de jos în sus.

### Date de intrare

- Linia 1: doi întregi `R` și `C` (1 <= R, C <= 100)
- Următoarele `R` linii: câte `C` întregi, separați prin spații (-10^9 <= x <= 10^9)

### Rezultat

- `C` linii cu câte `R` întregi, separați prin spații: matricea rotită.

### Exemple

```
Intrare:
2 3
1 2 3
4 5 6
Ieșire:
4 1
5 2
6 3
```

```
Intrare:
3 3
1 2 3
4 5 6
7 8 9
Ieșire:
7 4 1
8 5 2
9 6 3
```

```
Intrare:
1 4
10 20 30 40
Ieșire:
10
20
30
40
```

Un singur rând devine o singură coloană.
