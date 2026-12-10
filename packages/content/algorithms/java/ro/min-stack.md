Creează o clasă **StivaMinim**: o stivă care îți poate spune și cea mai mică valoare a ei. Clasa trebuie să aibă:

- `pune(int valoare)`: pune valoarea în vârful stivei
- `scoate()`: elimină valoarea din vârf și o returnează
- `minim()`: returnează cea mai mică valoare din stivă, fără să o elimine

`minim` nu trebuie să parcurgă toată stiva de fiecare dată, pentru că stiva poate fi foarte mare. Păstrează valorile minime pe parcurs: când pui o valoare, știi deja care este cea mai mică valoare de sub ea.

Citește comenzile de la stdin și afișează rezultatul fiecărei comenzi `scoate` și `minim`. Dacă stiva este goală, afișează `Goala`.

### Date de intrare

- Linia 1: un număr întreg N, numărul de comenzi (1 <= N <= 10^5)
- Următoarele N linii: câte o comandă pe linie

Comenzi:

- `pune X`: pune X în vârful stivei (X este orice valoare de tip `int`)
- `scoate`: elimină valoarea din vârf și afișeaz-o, sau afișează `Goala`
- `minim`: afișează cea mai mică valoare din stivă, sau afișează `Goala`

### Rezultat

- Câte o linie pentru fiecare comandă `scoate` și `minim`

### Exemple

```
Intrare:
7
pune 5
pune 3
minim
scoate
minim
scoate
minim

Ieșire:
3
3
5
5
Goala
```

```
Intrare:
6
pune 2
pune 2
pune 7
scoate
scoate
minim

Ieșire:
7
2
2
```

Cea mai mică valoare poate apărea în stivă de mai multe ori. După ce un `2` este eliminat, celălalt `2` rămâne cel mai mic.

```
Intrare:
2
scoate
minim

Ieșire:
Goala
Goala
```

```
Intrare:
3
pune -2147483648
pune 2147483647
minim

Ieșire:
-2147483648
```
