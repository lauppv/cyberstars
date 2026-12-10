Creează o clasă **CacheLRU**. Un cache păstrează un număr mic de perechi cheie și valoare, ca un program să le găsească din nou repede. Are o capacitate fixă C. Când este plin și vine o cheie nouă, elimină cheia **folosită cel mai demult**: cheia care a fost folosită ultima dată acum cel mai mult timp.

Clasa trebuie să aibă:

- `obtine(int cheie)`: returnează valoarea cheii, sau `-1` dacă cheia nu este în cache
- `pune(int cheie, int valoare)`: salvează valoarea sub cheie

Atât `obtine` (când găsește cheia), cât și `pune` fac din cheie cea mai recent folosită. Când `pune` primește o cheie care este deja în cache, schimbă doar valoarea. Când `pune` primește o cheie nouă și cache-ul este plin, mai întâi elimină cheia folosită cel mai demult.

Citește capacitatea și comenzile, și afișează rezultatul fiecărui `obtine`.

### Date de intrare

- Linia 1: două numere întregi C și N separate printr-un spațiu, capacitatea și numărul de comenzi (1 <= C <= 1000, 1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie, într-una din aceste forme:
  - `pune K V`: salvează valoarea V sub cheia K
  - `obtine K`: afișează valoarea salvată sub cheia K
- Cheile și valorile sunt numere întregi (0 <= K <= 10^9, 0 <= V <= 10^9)

### Rezultat

- Pentru fiecare `obtine`: valoarea salvată sub cheie, sau `-1` dacă cheia nu este în cache

### Exemple

```
Intrare:
2 7
pune 1 10
pune 2 20
obtine 1
pune 3 30
obtine 2
obtine 3
obtine 1

Ieșire:
10
-1
30
10
```

`obtine 1` face din cheia 1 cea mai recent folosită. Așa că atunci când vine cheia 3, cache-ul elimină cheia 2.

```
Intrare:
1 4
pune 5 50
pune 5 55
obtine 5
obtine 6

Ieșire:
55
-1
```

```
Intrare:
2 6
pune 1 1
pune 2 2
pune 1 100
pune 3 3
obtine 2
obtine 1

Ieșire:
-1
100
```

`pune 1 100` schimbă valoarea cheii 1 și o face și cea mai recent folosită. Așa că cheia 2 este cea care pleacă.

```
Intrare:
3 1
obtine 0

Ieșire:
-1
```
