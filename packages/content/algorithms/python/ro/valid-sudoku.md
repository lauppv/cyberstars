O tablă de sudoku are 9 rânduri și 9 coloane și este împărțită în nouă **pătrate de 3x3**. Unele celule conțin o cifră de la 1 la 9, iar celelalte sunt goale.

Verifică dacă tabla este **validă**: nicio cifră nu apare de două ori pe același rând, pe aceeași coloană sau în același pătrat de 3x3. Verifică doar celulele completate. Tabla nu trebuie să fie completă și nu trebuie să verifici dacă poate fi rezolvată.

### Date de intrare

- 9 linii, fiecare cu exact 9 caractere, fără spații. Fiecare caracter este o cifră de la `1` la `9` sau `.` pentru o celulă goală.

### Rezultat

Afișează `True` dacă tabla este validă, `False` altfel.

### Exemple

```
Intrare:
......71.
....17.46
1...4..9.
.....6...
...4.86.9
......8.4
29.3....5
8.356..27
..57.91..

Ieșire:
True
```

```
Intrare:
.....471.
....17.46
1...4..9.
.....6...
...4.86.9
......8.4
29.3....5
8.356..27
..57.91..

Ieșire:
False
```

Noul `4` de pe prima linie nu este pe același rând sau pe aceeași coloană cu alt `4`, dar pătratul din mijloc de sus are acum doi.

```
Intrare:
2.....71.
....17.46
1...4..9.
.....6...
...4.86.9
......8.4
29.3....5
8.356..27
..57.91..

Ieșire:
False
```

Prima coloană are acum doi de `2`.
