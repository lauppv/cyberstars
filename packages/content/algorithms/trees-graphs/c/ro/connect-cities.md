O țară are `n` orașe, numerotate de la `0` la `n - 1`, și încă niciun drum. Există o listă de drumuri care pot fi construite, fiecare între două orașe și cu un cost. Alege ce drumuri construiești astfel încât să poți merge cu mașina din orice oraș în orice alt oraș, poate prin alte orașe. Afișează cel mai mic cost total, sau `-1` dacă nici toate drumurile la un loc nu leagă toate orașele.

### Cum se scriu drumurile

Pe prima linie sunt numărul de orașe `n` și numărul de drumuri `m`. Urmează `m` linii, câte una pentru fiecare drum: cele două orașe pe care le unește și cât costă să fie construit. Un drum merge în ambele sensuri.

```
0 ---3--- 1
|       / |
4     2   2
|   /     |
2 ---2--- 3
```

Drumurile acestea se scriu:

```
4 5
0 1 3
1 3 2
0 2 4
2 3 2
1 2 2
```

Partea ascunsă a programului citește deja drumurile în tablourile globale `vecini`, `costuri` și `numar`: drumurile din `u` duc la `vecini[u][i]` și costă `costuri[u][i]`, pentru `i` de la `0` la `numar[u] - 1`, apoi afișează ce întoarce `leaga_orasele`. Tu scrii `leaga_orasele`.

### Date de intrare

- Linia 1: `n` și `m`. Sunt între 1 și 500 de orașe și cel mult 2000 de drumuri.
- Următoarele `m` linii: drumurile, fiecare `u v cost`, unde `cost` e între 1 și 1000. Niciun drum nu unește un oraș cu el însuși și nicio pereche de orașe nu e unită de două drumuri.

### Rezultat

Cel mai mic cost total, sau `-1`.

### Exemple

```
Intrare:
4 5
0 1 3
1 3 2
0 2 4
2 3 2
1 2 2

Ieșire:
7
```

O variantă e să construiești `1 2`, `1 3` și `0 1`, cu 2 + 2 + 3 = 7. Nicio alegere mai ieftină nu leagă toate cele patru orașe.

```
Intrare:
3 1
0 1 5

Ieșire:
-1
```

Niciun drum nu ajunge în orașul `2`.

```
Intrare:
1 0

Ieșire:
0
```

E un singur oraș, așa că nu e nevoie de niciun drum.
