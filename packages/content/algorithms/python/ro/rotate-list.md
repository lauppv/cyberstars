Rotește o listă de numere spre **dreapta** cu `k` pași. La un pas, ultimul număr se mută la începutul listei.

De exemplu, dacă rotești `1 2 3 4 5` cu un pas obții `5 1 2 3 4`, iar cu doi pași obții `4 5 1 2 3`.

### Date de intrare

- Linia 1: un număr întreg `n`, câte numere sunt (1 <= n <= 2·10^4).
- Linia 2: `n` numere întregi separate prin spații, fiecare între -10^9 și 10^9.
- Linia 3: un număr întreg `k`, numărul de pași (0 <= k <= 10^9).

### Rezultat

Lista rotită, cu numerele separate prin spații.

### Exemple

```
Intrare:
5
1 2 3 4 5
2

Ieșire:
4 5 1 2 3
```

```
Intrare:
3
7 8 9
4

Ieșire:
9 7 8
```

`k` poate fi mai mare decât lista. După 3 pași, o listă de 3 numere ajunge din nou cum era la început, deci 4 pași dau aceeași listă ca 1 pas.

```
Intrare:
2
10 20
0

Ieșire:
10 20
```

Cu `k = 0` lista nu se schimbă.

`k` poate ajunge până la 10^9, deci dacă faci pașii unul câte unul durează prea mult. Află unde ajunge lista fără să faci fiecare pas.
