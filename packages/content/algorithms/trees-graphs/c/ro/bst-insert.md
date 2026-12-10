Citește un arbore binar de căutare și o valoare care nu e încă în el. Adaugă valoarea în arbore ca o **frunză** nouă, adică un nod fără copii, și afișează arborele nou.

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

Într-un **arbore binar de căutare** orice valoare din subarborele stâng al unui nod e mai mică decât valoarea nodului, orice valoare din subarborele drept e mai mare, iar nicio valoare nu se repetă. Arborele de mai sus e unul. Ca să cauți o valoare, pornești de la rădăcină și mergi la stânga când valoarea e mai mică decât cea a nodului, la dreapta când e mai mare. Nodul nou merge în locul gol unde se termină căutarea, așa că arborele rămâne un arbore binar de căutare.

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi afișează arborele pe care îl întoarce `insereaza`, scris la fel. Tu scrii `insereaza`, care primește rădăcina și valoarea și întoarce rădăcina arborelui nou. Nodul nou îl faci cu `nod_nou(valoare)`, pe care partea ascunsă îl are deja.

### Date de intrare

- Linia 1: un arbore binar de căutare, scris ca mai sus, cu cel mult 500 de noduri, fiecare valoare între -10^4 și 10^4. Arborele poate fi gol.
- Linia 2: valoarea de adăugat, între -10^4 și 10^4, care nu e încă în arbore.

### Rezultat

Arborele nou pe o linie, scris ca mai sus, fără `null`-urile de la sfârșit.

### Exemple

```
Intrare:
8 4 11 2 null 9 15
5

Ieșire:
8 4 11 2 5 9 15
```

`5` e mai mic decât `8`, așa că se merge la stânga, la `4`. E mai mare decât `4`, iar `4` nu are copil drept, așa că `5` devine copilul drept al lui `4`.

```
Intrare:
8 4 11 2 null 9 15
10

Ieșire:
8 4 11 2 null 9 15 null null null 10
```

`10` merge la dreapta lui `8`, apoi la stânga lui `11`, apoi la dreapta lui `9`, unde e un loc gol:

```
        8
      /   \
     4     11
    /     /  \
   2     9    15
          \
           10
```

```
Intrare:
null
3

Ieșire:
3
```

Într-un arbore gol, nodul nou devine rădăcina.
