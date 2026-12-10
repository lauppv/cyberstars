Un **subarbore** e un copil al unui nod, împreună cu tot ce e sub el. **Adâncimea** lui e câte noduri are cel mai lung drum al lui în jos, iar un subarbore gol are adâncimea 0. Un arbore binar e **echilibrat** când, la fiecare nod, adâncimea subarborelui stâng și cea a subarborelui drept diferă cu cel mult 1. Citește un arbore binar și afișează `true` dacă e echilibrat, `false` dacă nu. Un arbore gol e echilibrat.

### Cum se scrie un arbore

Un arbore vine pe o singură linie, citit nivel cu nivel, de la stânga la dreapta. După un nod vin două locuri pentru copiii lui, întâi cel stâng, iar un copil care lipsește se scrie `null`. `null`-urile de la sfârșit se lasă deoparte, iar un arbore gol e doar `null`.

```
        8
      /   \
     4     11
    /     /  \
   2     9    15
```

Arborele acesta se scrie `8 4 11 2 null 9 15`: întâi `8`, apoi copiii lui, `4` și `11`, apoi copiii lui `4` (`2` și niciunul), apoi cei ai lui `11` (`9` și `15`). Copiii lui `2`, `9` și `15` ar fi toți `null` la sfârșit, așa că se lasă deoparte.

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi afișează `true` sau `false` după ce întoarce `este_echilibrat`. Tu scrii `este_echilibrat`.

### Date de intrare

- Linia 1: arborele, scris ca mai sus. Arborele are cel mult 500 de noduri, fiecare valoare între -10^4 și 10^4.

### Rezultat

`true` dacă arborele e echilibrat, altfel `false`.

### Exemple

```
Intrare:
8 4 11 2 null 9 15

Ieșire:
true
```

La `4` subarborele stâng are adâncimea 1, iar cel drept e gol, deci diferența e 1. La toate celelalte noduri cei doi subarbori au aceeași adâncime.

```
Intrare:
1 2 3 4 null null 5 6 null null 7

Ieșire:
false
```

La rădăcină ambii subarbori au adâncimea 3, dar la `2` subarborele stâng are adâncimea 2, iar cel drept e gol:

```
        1
      /   \
     2     3
    /       \
   4         5
  /           \
 6             7
```

```
Intrare:
1 null 2 null 3

Ieșire:
false
```

La rădăcină subarborele stâng e gol, iar cel drept are adâncimea 2.

```
Intrare:
null

Ieșire:
true
```

Un arbore gol e echilibrat.
