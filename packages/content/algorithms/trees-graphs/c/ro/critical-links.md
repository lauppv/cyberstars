O rețea are `n` servere unite prin legături. Fiecare legătură unește două servere și merge în ambele sensuri, iar prin legături fiecare server poate ajunge la fiecare alt server. O legătură e **critică** atunci când, dacă o scoți, un server nu mai poate ajunge la un alt server. Rețeaua vine ca graf, câte un nod pentru fiecare server și câte o muchie pentru fiecare legătură. Afișează toate legăturile critice, sau `-1` dacă nicio legătură nu e critică.

### Cum se scrie un graf

Pe prima linie sunt numărul de noduri `n` și numărul de muchii `m`. Urmează `m` linii, câte una pentru fiecare muchie, cu cele două noduri pe care le unește. Nodurile sunt numerotate de la `0` la `n - 1`, iar o muchie merge în ambele sensuri.

```
0 --- 2
 \   /
  \ /
   1 --- 3 --- 4
```

Graful acesta se scrie:

```
5 5
0 1
1 2
2 0
1 3
3 4
```

E primul exemplu de mai jos.

Partea ascunsă a programului citește deja graful în tablourile globale `vecini` și `numar`, unde `vecini[u][0]` până la `vecini[u][numar[u] - 1]` sunt vecinii lui `u`. Ea ia legăturile pe care `legaturi_critice` le scrie în `legaturi`, o scrie pe fiecare cu nodul mai mic întâi, le sortează și le afișează, sau afișează `-1` când întoarce 0. Tu scrii `legaturi_critice`, care scrie fiecare legătură critică în `legaturi`, ca `legaturi[i][0]` și `legaturi[i][1]`, în orice ordine și cu oricare nod întâi, și întoarce câte legături a scris.

### Date de intrare

- Linia 1: `n` și `m`. Sunt între 2 și 500 de noduri și între `n - 1` și 2000 de muchii.
- Următoarele `m` linii: muchiile. Nicio muchie nu unește un nod cu el însuși, nicio pereche de noduri nu e unită de două muchii și fiecare nod poate ajunge la fiecare alt nod.

### Rezultat

Legăturile critice, câte una pe linie, fiecare scrisă `u v` cu `u` mai mic decât `v`. Sunt sortate după `u`, apoi după `v`. Dacă nicio legătură nu e critică, `-1`.

### Exemple

```
Intrare:
5 5
0 1
1 2
2 0
1 3
3 4

Ieșire:
1 3
3 4
```

Fără `1 3`, nodurile `3` și `4` rămân despărțite de restul. Fără `3 4`, nodul `4` rămâne singur. Legăturile triunghiului `0`, `1`, `2` nu sunt critice: dacă una dispare, celelalte două țin triunghiul legat.

```
Intrare:
6 7
0 1
1 2
2 0
3 4
4 5
5 3
3 2

Ieșire:
2 3
```

Fiecare nod are cel puțin două legături, dar `3 2` e singura legătură dintre cele două triunghiuri. Se afișează `2 3`, cu nodul mai mic întâi.

```
Intrare:
4 4
0 1
1 2
2 3
3 0

Ieșire:
-1
```

Legăturile formează un inel, așa că fără oricare dintre ele celelalte leagă în continuare toate nodurile.
