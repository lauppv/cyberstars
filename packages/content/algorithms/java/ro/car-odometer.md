Creează o clasă **Masina** cu două contoare pentru kilometrii pe care îi parcurge. Amândouă încep de la 0:

- contorul **total** numără fiecare kilometru parcurs vreodată de mașină
- contorul de **parcurs** numără kilometrii de la ultima resetare

Clasa trebuie să aibă:

- `conduce(int km)`: adaugă kilometrii la ambele contoare
- `reseteazaParcurs()`: pune contorul de parcurs înapoi la 0. Contorul total nu se schimbă

Contorul total are doar 6 cifre, ca acela dintr-o mașină adevărată. După `999999` începe din nou de la `000000`. Contorul de parcurs nu are o astfel de limită.

Citește comenzile și rulează-le pe o singură mașină. Pentru fiecare `arata`, afișează ambele contoare.

### Date de intrare

- Linia 1: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie:
  - `conduce K`: mașina parcurge K kilometri (1 <= K <= 10^5)
  - `reseteaza`: resetează contorul de parcurs
  - `arata`: afișează contoarele

### Rezultat

- Pentru fiecare `arata`: contorul total pe 6 cifre (cu zerouri în față), un spațiu, apoi contorul de parcurs

### Exemple

```
Intrare:
5
conduce 100
conduce 50
arata
reseteaza
arata

Ieșire:
000150 150
000150 0
```

```
Intrare:
12
conduce 100000
conduce 100000
conduce 100000
conduce 100000
conduce 100000
conduce 100000
conduce 100000
conduce 100000
conduce 100000
conduce 100000
conduce 42
arata

Ieșire:
000042 1000042
```

După 1000000 de kilometri, contorul total începe din nou de la `000000`, așa că arată `000042`. Contorul de parcurs arată toți cei 1000042 de kilometri.

```
Intrare:
1
arata

Ieșire:
000000 0
```

```
Intrare:
6
conduce 7
reseteaza
conduce 3
arata
reseteaza
arata

Ieșire:
000010 3
000010 0
```
