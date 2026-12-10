Având o listă de cuvinte, găsește **cel mai lung prefix comun** al lor: cel mai lung început pe care îl au toate cuvintele.

De exemplu, `flower`, `flow` și `flight` încep toate cu `fl`, dar nu toate încep cu `flo`. Deci răspunsul este `fl`.

### Date de intrare

- Linia 1: un număr întreg `n`, câte cuvinte sunt (1 <= n <= 10^4).
- Linia 2: `n` cuvinte separate prin spații. Fiecare cuvânt are între 1 și 100 de litere mici `a`-`z`.

### Rezultat

Cel mai lung prefix comun. Dacă cuvintele nu au deloc un început comun, afișează `-`.

### Exemple

```
Intrare:
3
flower flow flight

Ieșire:
fl
```

```
Intrare:
3
dog racecar car

Ieșire:
-
```

Cuvintele nu au în comun nici măcar prima literă, deci nu există un prefix comun.

```
Intrare:
3
ab abc abcd

Ieșire:
ab
```

Un cuvânt întreg poate fi prefixul, atunci când este începutul tuturor celorlalte cuvinte.

```
Intrare:
1
interview

Ieșire:
interview
```

Cu un singur cuvânt, răspunsul este tot cuvântul.
