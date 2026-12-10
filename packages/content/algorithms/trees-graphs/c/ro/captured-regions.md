O hartă e o grilă în care `#` e uscat și `.` e apă. Un grup de celule de apă între care poți înota, trecând de pe o celulă de apă doar pe o celulă de apă vecină, e un **lac** când niciuna dintre celulele lui nu e pe marginea hărții. Apa care ajunge la margine face parte din mare, așa că nu e un lac. Transformă fiecare lac în uscat și afișează harta.

### Cum se scrie o grilă

Pe prima linie sunt numărul de rânduri și numărul de coloane. Urmează rândurile, de sus în jos, fiecare pe linia lui, fără spații. Rândurile și coloanele sunt numerotate de la `0`. Două celule sunt vecine când au o latură comună: sus, jos, stânga sau dreapta, niciodată pe diagonală.

Partea ascunsă a programului citește deja harta în variabilele globale `randuri`, `coloane` și `grila`, unde `grila[r][c]` e celula de pe rândul `r`, coloana `c`, apelează `umple_lacurile`, apoi afișează harta. Tu scrii `umple_lacurile`, care schimbă celulele direct în grila primită.

### Date de intrare

- Linia 1: numărul de rânduri și numărul de coloane, fiecare între 1 și 25.
- Următoarele linii: harta, scrisă cu `#` și `.`.

### Rezultat

Rândurile hărții după ce lacurile sunt umplute, câte unul pe linie.

### Exemple

```
Intrare:
5 6
######
#..#..
#.##.#
####.#
#.####

Ieșire:
######
####..
####.#
####.#
#.####
```

Apa din stânga, de pe rândurile `1` și `2`, e închisă de uscat, așa că e un lac și devine uscat. Apa din dreapta ajunge la margine pe rândul `1`, coloana `5`, iar celula de pe rândul `4`, coloana `1` e chiar pe margine, așa că amândouă rămân apă.

```
Intrare:
4 4
####
#.##
##.#
###.

Ieșire:
####
####
####
###.
```

Amândouă celulele de apă dinăuntru sunt lacuri. Cea de pe rândul `2`, coloana `2` atinge apa din colțul hărții doar pe diagonală, iar pe diagonală nu se poate înota.
