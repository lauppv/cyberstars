O companie aeriană zboară între `n` orașe, numerotate de la `0` la `n - 1`. Fiecare zbor merge de la un oraș la altul, doar în sensul acela, și are un preț. Vrei să călătorești din orașul `s` în orașul `t` cu cel mult `k` **escale**. O escală e un oraș în care aterizezi pe drum, între `s` și `t`, așa că o călătorie cu cel mult `k` escale ia cel mult `k + 1` zboruri. Afișează cel mai mic preț total al unei astfel de călătorii, sau `-1` dacă nu există niciuna.

### Cum se scriu zborurile

Pe prima linie sunt numărul de orașe `n` și numărul de zboruri `m`. Urmează `m` linii, câte una pentru fiecare zbor: `u v pret` e un zbor din orașul `u` în orașul `v` care costă `pret`. E un graf orientat: fiecare zbor e o muchie de la `u` la `v` și merge doar în sensul acela. Pe ultima linie sunt `s`, `t` și `k`.

```
0 --100--> 1 --100--> 2 --100--> 3
|                     ^          ^
+---------250---------+          |
|                                |
+--------------700---------------+
```

Acestea sunt zborurile din exemplele de mai jos:

```
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
```

Partea ascunsă a programului citește deja zborurile în tablourile globale `vecini`, `preturi` și `numar`: zborurile din `u` duc la `vecini[u][i]` și costă `preturi[u][i]`, pentru `i` de la `0` la `numar[u] - 1`, apoi afișează ce întoarce `cel_mai_ieftin_zbor`. Tu scrii `cel_mai_ieftin_zbor`.

### Date de intrare

- Linia 1: `n` și `m`. Sunt între 2 și 500 de orașe și cel mult 2000 de zboruri.
- Următoarele `m` linii: zborurile, fiecare `u v pret`, unde `pret` e între 1 și 1000. Niciun zbor nu pleacă dintr-un oraș în el însuși și nu există două zboruri din același oraș în același oraș.
- Ultima linie: `s`, `t` și `k`. `s` și `t` sunt diferite, iar `k` e între 0 și `n - 1`.

### Rezultat

Cel mai mic preț total, sau `-1`.

### Exemple

```
Intrare:
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
0 3 2

Ieșire:
300
```

Cu 2 escale poți zbura de la `0` la `1`, la `2` și la `3`, ceea ce costă 100 + 100 + 100 = 300.

```
Intrare:
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
0 3 1

Ieșire:
350
```

Cu o singură escală, drumul prin `1` și `2` nu e permis. Cel mai bun e de la `0` la `2` și apoi la `3`, cu 250 + 100 = 350.

```
Intrare:
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
0 3 0

Ieșire:
700
```

Fără nicio escală, rămâne doar zborul direct de la `0` la `3`.
