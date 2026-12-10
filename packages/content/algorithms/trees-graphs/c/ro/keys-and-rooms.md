O clădire are `n` camere, numerotate de la `0` la `n - 1`. Toate camerele în afară de camera `0` sunt încuiate, iar în unele camere sunt chei de la alte camere. Pornești din camera `0`. În fiecare cameră în care intri, iei toate cheile din ea, iar o cheie îți deschide camera ei. Afișează `true` dacă poți deschide toate camerele, `false` dacă nu poți.

### Cum se scriu cheile

Pe prima linie sunt numărul de camere `n` și numărul de chei `m`. Urmează `m` linii, câte o cheie `u v` pe fiecare: în camera `u` e cheia de la camera `v`. E un graf orientat: fiecare cheie e o muchie de la `u` la `v` și merge doar în sensul acela.

```
0 --> 1 --> 2 --> 3
```

Acestea sunt cheile din primul exemplu de mai jos: în camera `0` e cheia de la camera `1`, în camera `1` cheia de la camera `2`, iar în camera `2` cheia de la camera `3`.

Partea ascunsă a programului citește deja cheile în tablourile globale `vecini` și `numar`, unde `vecini[u][0]` până la `vecini[u][numar[u] - 1]` sunt camerele ale căror chei sunt în camera `u`, apoi afișează `true` sau `false` după ce întoarce `pot_deschide_toate`. Tu scrii `pot_deschide_toate`.

### Date de intrare

- Linia 1: `n` și `m`. Sunt între 1 și 500 de camere și cel mult 2000 de chei.
- Următoarele `m` linii: cheile. Nicio cheie nu e în camera pe care o deschide și nicio cheie nu e scrisă de două ori.

### Rezultat

`true` dacă poți deschide toate camerele, altfel `false`.

### Exemple

```
Intrare:
4 3
0 1
1 2
2 3

Ieșire:
true
```

Iei din camera `0` cheia de la camera `1`, apoi din camera `1` cheia de la camera `2`, apoi din camera `2` cheia de la camera `3`.

```
Intrare:
4 3
0 1
2 3
3 2

Ieșire:
false
```

În camerele `2` și `3` e câte o cheie de la cealaltă, așa că ambele chei rămân încuiate.

```
Intrare:
3 2
0 1
2 1

Ieșire:
false
```

Nicio cameră nu are cheia de la camera `2`. În camera `2` e o cheie, dar nu poți intra să o iei.
