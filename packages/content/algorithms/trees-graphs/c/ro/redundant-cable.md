Un oraș are `n` turnuri și `n` cabluri. Fiecare cablu unește două turnuri și merge în ambele sensuri. Prin cabluri, fiecare turn e legat de fiecare alt turn, iar cablurile formează exact un **cerc**: un drum care pleacă dintr-un turn și se întoarce în el fără să folosească de două ori același cablu. Deci un cablu e în plus. Afișează un cablu pe care îl poți scoate astfel încât fiecare turn să rămână legat de fiecare alt turn și să nu mai rămână niciun cerc. Când se pot scoate mai multe cabluri, afișează-l pe cel care apare ultimul în date.

### Cum se scriu cablurile

Pe prima linie sunt numărul de turnuri `n` și numărul de cabluri `m`, care aici e mereu egal cu `n`. Urmează `m` linii, câte una pentru fiecare cablu, cu cele două turnuri pe care le unește. Turnurile sunt numerotate de la `0` la `n - 1`.

```
1 --- 0 --- 3 --- 4
 \   /
  \ /
   2
```

Acesta e al doilea exemplu de mai jos. Cablurile `0 1`, `1 2` și `2 0` formează cercul.

Partea ascunsă a programului citește deja cablurile în variabilele globale `n`, `m` și `cabluri`, unde `cabluri[i][0]` și `cabluri[i][1]` sunt turnurile cablului de pe linia `i` a listei, numărând de la `0`. Ea afișează cablul a cărui poziție o întoarce `cablul_in_plus`. Tu scrii `cablul_in_plus`, care întoarce poziția cablului de scos.

### Date de intrare

- Linia 1: `n` și `m`, cu `m` egal cu `n`. Sunt între 3 și 500 de turnuri.
- Următoarele `m` linii: cablurile. Niciun cablu nu unește un turn cu el însuși și nicio pereche de turnuri nu e unită de două cabluri.

### Rezultat

Cablul de scos, scris ca în date.

### Exemple

```
Intrare:
3 3
0 1
1 2
0 2

Ieșire:
0 2
```

Toate cele trei cabluri sunt pe cerc, așa că oricare poate fi scos. `0 2` apare ultimul.

```
Intrare:
5 5
0 1
3 4
1 2
2 0
0 3

Ieșire:
2 0
```

`0 3` apare ultimul, dar fără el turnurile `3` și `4` rămân izolate. Dintre cablurile de pe cerc, `2 0` apare ultimul.
