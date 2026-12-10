Un antrenor are `n` jucători și o listă de perechi de jucători care nu pot fi în aceeași echipă. Afișează `true` dacă antrenorul poate împărți toți jucătorii în două echipe astfel încât nicio astfel de pereche să nu ajungă în aceeași echipă, `false` dacă nu se poate. O echipă poate rămâne goală. Jucătorii vin ca graf, câte un nod pentru fiecare jucător și câte o muchie pentru fiecare pereche care nu poate sta în aceeași echipă.

### Cum se scrie un graf

Pe prima linie sunt numărul de noduri `n` și numărul de muchii `m`. Urmează `m` linii, câte una pentru fiecare muchie, cu cele două noduri pe care le unește. Nodurile sunt numerotate de la `0` la `n - 1`, iar o muchie merge în ambele sensuri.

```
0 --- 1     2 --- 3
             \   /
               4
```

Graful acesta se scrie:

```
5 4
0 1
2 3
3 4
4 2
```

Un graf poate avea mai multe bucăți, ca acesta: `0` și `1` sunt o bucată, iar `2`, `3` și `4` sunt alta.

Partea ascunsă a programului citește deja graful în tablourile globale `vecini` și `numar`, unde `vecini[u][0]` până la `vecini[u][numar[u] - 1]` sunt vecinii lui `u`, apoi afișează `true` sau `false` după ce întoarce `se_pot_imparti`. Tu scrii `se_pot_imparti`.

### Date de intrare

- Linia 1: `n` și `m`. Sunt între 1 și 500 de noduri și cel mult 2000 de muchii.
- Următoarele `m` linii: muchiile. Nicio muchie nu unește un nod cu el însuși și nicio pereche de noduri nu e unită de două muchii.

### Rezultat

`true` dacă jucătorii pot fi împărțiți în două echipe, altfel `false`.

### Exemple

```
Intrare:
4 4
0 1
1 2
2 3
3 0

Ieșire:
true
```

O echipă e `0` și `2`, cealaltă e `1` și `3`.

```
Intrare:
3 3
0 1
1 2
2 0

Ieșire:
false
```

`0` și `1` trebuie să fie în echipe diferite, iar `2` nu poate sta cu niciunul dintre ei.

```
Intrare:
5 4
0 1
2 3
3 4
4 2

Ieșire:
false
```

`0` și `1` se împart bine, dar `2`, `3` și `4` au aceeași problemă ca în exemplul de mai sus.
