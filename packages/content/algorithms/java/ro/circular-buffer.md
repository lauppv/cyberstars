Creează o clasă **BufferCircular**: un buffer care ține cel mult K valori și le dă înapoi începând cu cea mai veche. Păstrează valorile într-un array simplu de mărime K. Ține minte indexul celei mai vechi valori și numărul de valori. Când un index trece de capătul array-ului, revine la 0, așa că array-ul este folosit ca un cerc. Clasa trebuie să aibă:

- `scrie(int valoare)`: adaugă valoarea ca cea mai nouă. Dacă bufferul este plin, cea mai veche valoare este eliminată mai întâi, ca să facă loc.
- `citeste()`: elimină cea mai veche valoare și o returnează

Citește comenzile de la stdin și afișează rezultatul fiecărei comenzi `citeste` și `afiseaza`.

### Date de intrare

- Linia 1: un număr întreg K, capacitatea bufferului (1 <= K <= 1000)
- Linia 2: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie. Există cel mult 100 de comenzi `afiseaza`.

Comenzi:

- `scrie X`: adaugă X ca cea mai nouă valoare (X este orice valoare de tip `int`)
- `citeste`: elimină cea mai veche valoare și afișeaz-o, sau afișează `Gol`
- `afiseaza`: afișează toate valorile, de la cea mai veche la cea mai nouă, separate prin spații, sau afișează `Gol`

### Rezultat

- Câte o linie pentru fiecare comandă `citeste` și `afiseaza`

### Exemple

```
Intrare:
3
7
scrie 1
scrie 2
scrie 3
scrie 4
afiseaza
citeste
afiseaza

Ieșire:
2 3 4
2
3 4
```

```
Intrare:
2
8
citeste
scrie 5
citeste
afiseaza
scrie 6
scrie 7
scrie 8
afiseaza

Ieșire:
Gol
5
Gol
7 8
```

```
Intrare:
1
4
scrie 10
scrie 20
citeste
citeste

Ieșire:
20
Gol
```

Cu o capacitate de 1, fiecare `scrie` înlocuiește singura valoare.

```
Intrare:
3
6
scrie 1
scrie 2
citeste
scrie 3
scrie 4
afiseaza

Ieșire:
1
2 3 4
```

După `citeste`, cea mai veche valoare este la indexul 1 al array-ului. Valoarea `4` ajunge la indexul 0, din nou la începutul array-ului.
