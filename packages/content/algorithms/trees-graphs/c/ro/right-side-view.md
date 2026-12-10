Nodurile unui arbore binar stau pe **niveluri**: rădăcina pe primul nivel, copiii ei pe al doilea, copiii lor pe al treilea și tot așa. Stai în partea dreaptă a arborelui și uită-te la el: pe fiecare nivel vezi doar ultimul nod, cel mai din dreapta. Citește un arbore binar și afișează valorile pe care le vezi, de la rădăcină în jos.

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

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi afișează valorile pe care `vedere_din_dreapta` le scrie în `vedere`, pe o linie. Tu scrii `vedere_din_dreapta`, care completează `vedere` cu valorile pe care le vezi, de la nivelul de sus până la cel de jos, și întoarce câte a scris.

### Date de intrare

- Linia 1: arborele, scris ca mai sus. Arborele are cel mult 500 de noduri, fiecare valoare între -10^4 și 10^4.

### Rezultat

O linie cu ultima valoare de pe fiecare nivel, de la rădăcină în jos, despărțite de câte un spațiu. Un arbore gol afișează o linie goală.

### Exemple

```
Intrare:
8 4 11 2 null 9 15

Ieșire:
8 11 15
```

```
Intrare:
1 2 3 4

Ieșire:
1 3 4
```

`4` e copilul stâng al lui `2`, dar nu mai e nimic altceva pe nivelul lui, așa că îl vezi. Dacă ai merge doar pe copiii drepți, l-ai pierde:

```
      1
     / \
    2   3
   /
  4
```

```
Intrare:
1 2 null null 5

Ieșire:
1 2 5
```

Fiecare nivel are un singur nod, așa că îi vezi pe toți.
