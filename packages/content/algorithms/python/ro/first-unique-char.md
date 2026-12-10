Având un cuvânt, găsește **prima literă care apare o singură dată** în el și afișează poziția ei.

Pozițiile încep de la 0. Dacă fiecare literă apare de mai multe ori, afișează `-1`.

### Date de intrare

- O singură linie: un cuvânt `s` format din litere mici ale alfabetului englez (`a`-`z`), cu 1 <= lungimea lui `s` <= 10^5.

### Rezultat

Indicele (numărat de la 0) al primei litere care apare exact o dată în `s`, sau `-1` dacă nu există o astfel de literă.

### Exemple

```
Intrare:
swiss

Ieșire:
1
```

Litera `s` apare de trei ori. Următoarea literă, `w`, apare o singură dată, deci răspunsul este indicele ei, `1`.

```
Intrare:
aabbcc

Ieșire:
-1
```

Fiecare literă apare de două ori, deci nu există niciun răspuns.

```
Intrare:
banana

Ieșire:
0
```

```
Intrare:
abcabd

Ieșire:
2
```

`a` și `b` apar din nou mai târziu. `c` este prima literă care apare o singură dată.
