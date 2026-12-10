Un oraș are `n` oameni, numerotați de la `0` la `n - 1`, iar unii dintre ei au încredere în alții. **Judecătorul orașului** e singura persoană care nu are încredere în nimeni și în care au încredere toți ceilalți. Afișează numărul judecătorului, sau `-1` dacă orașul nu are judecător. Nu pot exista doi judecători, pentru că fiecare ar trebui să aibă încredere în celălalt.

### Cum se scrie încrederea

Pe prima linie sunt numărul de oameni `n` și numărul de linii `m`. Urmează `m` linii, câte una `u v` pe fiecare, care spune că `u` are încredere în `v`. E un graf orientat: fiecare linie e o muchie de la `u` la `v` și merge doar în sensul acela, așa că `v` nu are încredere în `u` decât dacă o spune altă linie.

```
0 --> 2 <-- 1
```

Acestea sunt liniile din primul exemplu de mai jos: `0` are încredere în `2`, iar `1` are încredere în `2`.

Partea ascunsă a programului citește deja liniile în tablourile globale `vecini` și `numar`, unde `vecini[u][0]` până la `vecini[u][numar[u] - 1]` sunt oamenii în care are încredere `u`, apoi afișează ce întoarce `gaseste_judecator`. Tu scrii `gaseste_judecator`.

### Date de intrare

- Linia 1: `n` și `m`. Sunt între 1 și 500 de oameni și cel mult 2000 de linii.
- Următoarele `m` linii: cine în cine are încredere. Nimeni nu are încredere în el însuși și nicio linie nu e scrisă de două ori.

### Rezultat

Numărul judecătorului, sau `-1`.

### Exemple

```
Intrare:
3 2
0 2
1 2

Ieșire:
2
```

`2` nu are încredere în nimeni, iar ceilalți doi au încredere în `2`.

```
Intrare:
3 3
0 2
1 2
2 0

Ieșire:
-1
```

Toți ceilalți au încredere în `2`, dar `2` are încredere în `0`, așa că `2` nu e judecătorul. Și nu mai e nimeni altcineva în care să aibă încredere toți ceilalți.

```
Intrare:
1 0

Ieșire:
0
```

Persoana `0` e singură: nu are încredere în nimeni și nu mai e nimeni care să trebuiască să aibă încredere în ea.
