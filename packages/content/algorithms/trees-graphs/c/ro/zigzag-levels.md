Citește un arbore binar și afișează-i valorile nivel cu nivel, în zigzag: rădăcina pe prima linie, copiii ei pe a doua, copiii lor pe a treia și tot așa. Primul nivel merge de la stânga la dreapta, al doilea de la dreapta la stânga, al treilea iar de la stânga la dreapta și tot așa, schimbând sensul la fiecare linie. Valorile de pe o linie sunt despărțite de câte un spațiu. Un arbore gol nu afișează nimic.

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

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi apelează `afiseaza_zigzag`. Tu scrii `afiseaza_zigzag`, care afișează nivelurile.

### Date de intrare

- Linia 1: arborele, scris ca mai sus. Arborele are cel mult 500 de noduri, fiecare valoare între -10^4 și 10^4.

### Rezultat

Câte o linie pentru fiecare nivel, de la rădăcină în jos: primul de la stânga la dreapta, al doilea de la dreapta la stânga și tot așa.

### Exemple

```
Intrare:
8 4 11 2 null 9 15

Ieșire:
8
11 4
2 9 15
```

Al doilea nivel merge de la dreapta la stânga, așa că `11` vine înaintea lui `4`. Al treilea merge iar de la stânga la dreapta.

```
Intrare:
1 2 3 4 5 6 7 null null 8 9

Ieșire:
1
3 2
4 5 6 7
9 8
```

```
      1
     / \
    2   3
   / \  / \
  4  5 6  7
    / \
   8   9
```

```
Intrare:
1 null 2 3

Ieșire:
1
2
3
```

Un nivel cu o singură valoare se citește la fel în ambele sensuri.
