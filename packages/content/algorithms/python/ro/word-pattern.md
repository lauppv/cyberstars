Având un **model** format din litere și o linie de cuvinte, verifică dacă cuvintele **respectă modelul**.

Cuvintele respectă modelul când ambele condiții sunt adevărate:

- Sunt tot atâtea cuvinte câte litere, iar fiecare literă corespunde cuvântului de pe aceeași poziție.
- Fiecare literă corespunde mereu **aceluiași cuvânt**, iar două litere **diferite** nu corespund niciodată aceluiași cuvânt.

De exemplu, modelul `abba` se potrivește cu `red blue blue red`: `a` este mereu `red`, iar `b` este mereu `blue`.

### Date de intrare

- Linia 1: modelul, un șir de litere mici ale alfabetului englez (`a`-`z`), cu 1 <= lungime <= 2·10^4.
- Linia 2: între 1 și 2·10^4 cuvinte separate prin câte un spațiu. Fiecare cuvânt are între 1 și 8 litere mici ale alfabetului englez.

### Rezultat

Afișează `True` dacă cuvintele respectă modelul, `False` altfel.

### Exemple

```
Intrare:
abba
red blue blue red

Ieșire:
True
```

```
Intrare:
abba
red blue blue blue

Ieșire:
False
```

Ultimul `a` ar trebui să fie din nou `red`, dar este `blue`.

```
Intrare:
ab
red red

Ieșire:
False
```

`a` și `b` sunt litere diferite, deci nu pot corespunde amândouă lui `red`.

```
Intrare:
aaa
red red

Ieșire:
False
```

Sunt 3 litere, dar doar 2 cuvinte.
