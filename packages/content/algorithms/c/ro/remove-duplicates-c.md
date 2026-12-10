Citește un array **sortat** și elimină valorile repetate **pe loc**: păstrează fiecare valoare o singură dată, la începutul aceluiași array, fără să faci un al doilea array. Apoi afișează câte valori diferite sunt și care sunt ele.

Array-ul este sortat, deci valorile egale stau una lângă alta. Folosește doi indici: `citire` trece prin fiecare element, iar `scriere` este locul unde merge următoarea valoare nouă. Când `a[citire]` este diferită de ultima valoare păstrată, copiaz-o în `a[scriere]` și mută `scriere` un pas. La final, primele `scriere` elemente sunt valorile diferite.

### Date de intrare

- Prima linie: un întreg `N` (1 <= N <= 2·10^4)
- Următoarele `N` linii: câte un număr întreg (-10^9 <= x <= 10^9), în ordine nedescrescătoare (fiecare număr este mai mare sau egal cu cel dinaintea lui)

### Rezultat

- Linia 1: `K`, numărul de valori diferite.
- Linia 2: cele `K` valori diferite, în aceeași ordine, separate prin spații.

### Exemple

```
Intrare:
6
1
1
2
3
3
3
Ieșire:
3
1 2 3
```

```
Intrare:
4
5
5
5
5
Ieșire:
1
5
```

Toate valorile sunt egale, deci rămâne doar una dintre ele.

```
Intrare:
3
-2
0
7
Ieșire:
3
-2 0 7
```

Nu există valori repetate, deci array-ul rămâne așa cum este.
