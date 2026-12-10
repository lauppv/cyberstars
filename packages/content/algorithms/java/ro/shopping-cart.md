Creează o clasă **Cos** pentru un magazin online. Clasa trebuie să aibă:

- `adaugaProdus(String nume, int pret, int cantitate)`: pune bucăți dintr-un produs în coș
- `scoateProdus(String nume, int cantitate)`: scoate bucăți dintr-un produs din coș
- `getTotal()`: returnează prețul a tot ce este în coș

Citește comenzile și afișează ce cer comenzile `total` și `lista`.

### Date de intrare

- Linia 1: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie:
  - `adauga NUME PRET CANT`: adaugă CANT bucăți din NUME, fiecare costă PRET euro. Dacă NUME este deja în coș, crește doar cantitatea, iar produsul își păstrează primul preț
  - `scoate NUME CANT`: scoate CANT bucăți din NUME. Dacă în coș sunt mai puține bucăți, le scoate pe toate. Un produs cu 0 bucăți rămase nu mai este în coș. Dacă NUME nu este în coș, afișează `Nu este in cos`
  - `total`: afișează `Total: X`, prețul a tot ce este în coș
  - `lista`: afișează fiecare produs din coș, în ordinea în care a intrat în coș, ca `NUME x CANT = SUBTOTAL`, unde SUBTOTAL este CANT × PRET. Dacă coșul este gol, afișează `Cos gol`
- NUME are între 1 și 20 de litere englezești. Literele mari și mici sunt diferite, deci `Tea` și `tea` sunt două produse
- 1 <= PRET <= 10^4 și 1 <= CANT <= 100
- Sunt cel mult 100 de comenzi `lista`, iar coșul nu are niciodată mai mult de 100 de produse diferite

### Rezultat

- Liniile pe care le afișează comenzile `scoate`, `total` și `lista`, în ordine

Totalul și un subtotal pot fi mai mari decât cel mai mare `int`, așa că folosește un `long` pentru ele.

### Exemple

```
Intrare:
6
adauga Milk 2 3
adauga Bread 3 1
adauga Milk 5 2
lista
scoate Bread 1
total

Ieșire:
Milk x 5 = 10
Bread x 1 = 3
Total: 10
```

Al doilea `adauga Milk` adaugă 2 bucăți la primul preț, 2 euro, așa că Milk costă 5 × 2 = 10.

```
Intrare:
4
scoate Apple 1
lista
adauga Apple 4 2
total

Ieșire:
Nu este in cos
Cos gol
Total: 8
```

```
Intrare:
4
adauga Tea 7 2
scoate Tea 5
lista
total

Ieșire:
Cos gol
Total: 0
```

Coșul are doar 2 bucăți de Tea, așa că `scoate Tea 5` le scoate pe amândouă.

```
Intrare:
5
adauga Tea 7 2
adauga Rice 3 1
scoate Tea 2
adauga Tea 9 1
lista

Ieșire:
Rice x 1 = 3
Tea x 1 = 9
```

Tea a ieșit din coș, așa că atunci când revine are un preț nou și vine după Rice.
