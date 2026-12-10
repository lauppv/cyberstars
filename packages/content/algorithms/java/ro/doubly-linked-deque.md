O **coadă dublă** (în engleză „deque”) este o listă în care poți adăuga și scoate valori la ambele capete: în față și în spate. Construiește una ca **listă dublu înlănțuită**:

- o clasă **Nod** cu trei câmpuri: `valoare`, `anterior` (nodul dinaintea lui) și `urmator` (nodul de după el)
- o clasă **CoadaDubla** care păstrează primul nod (`cap`) și ultimul nod (`coada`), cu metodele `adaugaInceput`, `adaugaSfarsit`, `scoateInceput` și `scoateSfarsit`

Pentru că fiecare nod știe care este nodul dinaintea lui, `scoateSfarsit` poate face un pas înapoi de la `coada` fără să parcurgă toată lista. Fiecare metodă schimbă doar câteva legături.

Nu folosi o colecție Java (`ArrayList`, `ArrayDeque`, `LinkedList` și altele asemenea) ca să păstrezi valorile.

### Date de intrare

- Linia 1: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie, într-una din aceste forme:
  - `adaugaInceput X`: adaugă X în față
  - `adaugaSfarsit X`: adaugă X în spate
  - `scoateInceput`: scoate valoarea din față și o afișează
  - `scoateSfarsit`: scoate valoarea din spate și o afișează
  - `afiseaza`: afișează toate valorile, din față în spate
- X este orice valoare de tip `int`
- Sunt cel mult 100 de comenzi `afiseaza`

### Rezultat

- Pentru fiecare `scoateInceput` și `scoateSfarsit`: valoarea scoasă, sau `Goala` dacă coada dublă este goală
- Pentru fiecare `afiseaza`: valorile din față în spate separate prin spații, sau `Goala` dacă coada dublă este goală

### Exemple

```
Intrare:
7
adaugaSfarsit 1
adaugaSfarsit 2
adaugaInceput 0
afiseaza
scoateSfarsit
scoateInceput
afiseaza

Ieșire:
0 1 2
2
0
1
```

```
Intrare:
3
scoateInceput
scoateSfarsit
afiseaza

Ieșire:
Goala
Goala
Goala
```

```
Intrare:
5
adaugaSfarsit 1
scoateInceput
adaugaSfarsit 2
adaugaInceput 3
afiseaza

Ieșire:
1
3 2
```

Când pleacă ultima valoare, atât `cap`, cât și `coada` trebuie să devină goale (`null`). Altfel următoarea valoare este legată de un nod care nu mai este în coada dublă.

```
Intrare:
4
adaugaInceput -2147483648
adaugaSfarsit 2147483647
scoateSfarsit
scoateSfarsit

Ieșire:
2147483647
-2147483648
```
