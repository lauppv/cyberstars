O companie aeriană zboară între `n` orașe, numerotate de la `0` la `n - 1`. Fiecare zbor merge de la un oraș la altul, doar în sensul acela. Afișează cele mai puține zboruri pe care trebuie să le iei ca să ajungi din orașul `s` în orașul `t`, `0` când `s` și `t` sunt același oraș, sau `-1` dacă nu poți ajunge acolo.

### Cum se scriu zborurile

Pe prima linie sunt numărul de orașe `n` și numărul de zboruri `m`. Urmează `m` linii, câte un zbor `u v` pe fiecare: un zbor din orașul `u` în orașul `v`. E un graf orientat: fiecare zbor e o muchie de la `u` la `v` și merge doar în sensul acela. Pe ultima linie sunt `s` și `t`.

```
0 --> 1 --> 2
|           |
v           v
3 --------> 4
```

Acestea sunt zborurile din exemplele de mai jos:

```
5 5
0 1
1 2
2 4
0 3
3 4
```

Partea ascunsă a programului citește deja zborurile în tablourile globale `vecini` și `numar`, unde `vecini[u][0]` până la `vecini[u][numar[u] - 1]` sunt orașele în care poți zbura din `u`, apoi afișează ce întoarce `cele_mai_putine_zboruri`. Tu scrii `cele_mai_putine_zboruri`.

### Date de intrare

- Linia 1: `n` și `m`. Sunt între 1 și 500 de orașe și cel mult 2000 de zboruri.
- Următoarele `m` linii: zborurile. Niciun zbor nu pleacă dintr-un oraș în el însuși și niciun zbor nu e scris de două ori.
- Ultima linie: `s` și `t`.

### Rezultat

Cele mai puține zboruri de la `s` la `t`, sau `-1`.

### Exemple

```
Intrare:
5 5
0 1
1 2
2 4
0 3
3 4
0 4

Ieșire:
2
```

Prin `1` și `2` drumul de la `0` la `4` ia 3 zboruri, dar prin `3` ia 2.

```
Intrare:
5 5
0 1
1 2
2 4
0 3
3 4
4 0

Ieșire:
-1
```

Niciun zbor nu pleacă din `4`, așa că nu te poți întoarce la `0`.

```
Intrare:
5 5
0 1
1 2
2 4
0 3
3 4
3 3

Ieșire:
0
```

Ești deja în orașul `3`.
