O hartă e o grilă în care `#` e uscat și `.` e apă. O **insulă** e un grup de celule de uscat între care poți merge, pășind de pe o celulă de uscat doar pe o celulă de uscat vecină. Mărimea unei insule e numărul de celule pe care le are. Afișează mărimea celei mai mari insule, sau `0` când harta nu are uscat.

### Cum se scrie o grilă

Pe prima linie sunt numărul de rânduri și numărul de coloane. Urmează rândurile, de sus în jos, fiecare pe linia lui, fără spații. Rândurile și coloanele sunt numerotate de la `0`. Două celule sunt vecine când au o latură comună: sus, jos, stânga sau dreapta, niciodată pe diagonală.

Partea ascunsă a programului citește deja harta în variabilele globale `randuri`, `coloane` și `grila`, unde `grila[r][c]` e celula de pe rândul `r`, coloana `c`, apoi afișează ce întoarce `cea_mai_mare_insula`. Tu scrii `cea_mai_mare_insula`.

### Date de intrare

- Linia 1: numărul de rânduri și numărul de coloane, fiecare între 1 și 25.
- Următoarele linii: harta, scrisă cu `#` și `.`.

### Rezultat

Numărul de celule ale celei mai mari insule.

### Exemple

```
Intrare:
4 5
##..#
#..##
..###
.#...

Ieșire:
6
```

Insula din dreapta are `6` celule. Celula de pe rândul `3`, coloana `1` o atinge doar într-un colț, așa că e o insulă separată.

```
Intrare:
3 3
###
#.#
###

Ieșire:
8
```

Cele `8` celule din jurul mijlocului sunt o singură insulă.

```
Intrare:
2 3
...
...

Ieșire:
0
```
