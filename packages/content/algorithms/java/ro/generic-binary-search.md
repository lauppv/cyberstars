Scrie **o singură** metodă generică ce face o căutare binară în orice array sortat ale cărui valori pot fi comparate:

`static <T extends Comparable<T>> int cautareBinara(T[] elemente, T tinta)`

Returnează poziția (indexul de la 0) lui `tinta` în `elemente`, sau `-1` dacă `tinta` nu este acolo. Folosește aceeași metodă pentru numere (`Integer[]`) și pentru cuvinte (`String[]`). Compară două valori cu `compareTo` și uită-te de fiecare dată la mijlocul părții care a rămas, ca fiecare pas să elimine jumătate din ea.

Nu folosi o căutare din bibliotecă (`Arrays.binarySearch`, `Collections.binarySearch`, `indexOf`) sau un map.

### Date de intrare

- Linia 1: tipul valorilor, `int` sau `cuvant`
- Linia 2: un număr întreg N, numărul de valori (1 <= N <= 2·10^4)
- Linia 3: N valori separate prin spații, în ordine strict crescătoare (nicio valoare nu apare de două ori)
  - pentru `int`: numere întregi între -10^9 și 10^9
  - pentru `cuvant`: cuvinte de 1 până la 20 de litere mici englezești (`a` până la `z`), în ordinea pe care o dă `compareTo` pentru stringuri
- Linia 4: un număr întreg Q, numărul de căutări (1 <= Q <= 2·10^4)
- Linia 5: Q valori separate prin spații, de același tip, valorile de căutat

### Rezultat

- Q linii: pentru fiecare căutare, indexul valorii în array, sau `-1` dacă nu este acolo

### Exemple

```
Intrare:
int
5
-5 0 3 8 12
4
8 1 -5 12

Ieșire:
3
-1
0
4
```

```
Intrare:
cuvant
4
apple banana cherry grape
3
cherry kiwi apple

Ieșire:
2
-1
0
```

```
Intrare:
int
1
7
2
7 6

Ieșire:
0
-1
```

Un array cu o singură valoare are nevoie tot de o comparație.

```
Intrare:
cuvant
3
ant bee cat
2
dog aardvark

Ieșire:
-1
-1
```

`dog` vine după toate cuvintele din array, iar `aardvark` vine înaintea lor, așa că niciunul nu este găsit.
