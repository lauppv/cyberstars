Creează o clasă **Ora** care păstrează o oră din zi, ca ore și minute. Clasa trebuie să aibă:

- `adaugaMinute(int minute)`: mută ora înainte cu atâtea minute
- `toString()`: returnează ora ca `HH:MM`, cu două cifre pentru ore și două pentru minute

O zi are 24 de ore, așa că după `23:59` ora este din nou `00:00`.

Citește o oră de început și o listă de minute de adăugat. După fiecare adăugare, afișează ora nouă.

### Date de intrare

- Linia 1: două numere întregi H și M separate printr-un spațiu, ora de început (0 <= H <= 23, 0 <= M <= 59)
- Linia 2: un număr întreg N, numărul de adăugări (1 <= N <= 1000)
- Următoarele N linii: câte un număr întreg K pe linie, minutele de adăugat (0 <= K <= 10^5)

### Rezultat

- N linii: ora după fiecare adăugare, ca `HH:MM`

### Exemple

```
Intrare:
9 30
3
15
45
120

Ieșire:
09:45
10:30
12:30
```

```
Intrare:
23 50
2
15
1440

Ieșire:
00:05
00:05
```

1440 de minute înseamnă o zi întreagă, așa că ora nu se schimbă.

```
Intrare:
0 0
1
0

Ieșire:
00:00
```

```
Intrare:
12 0
1
100000

Ieșire:
22:40
```

100000 de minute înseamnă 69 de zile întregi, 10 ore și 40 de minute. Doar cele 10 ore și 40 de minute schimbă ora.
