O **muchie** e legătura dintre un nod și unul dintre copiii lui. Un **drum** merge de la un nod la altul pe muchii, trecând prin fiecare nod cel mult o dată. **Diametrul** unui arbore e câte muchii are cel mai lung drum al lui, iar drumul acesta nu trebuie să treacă prin rădăcină. Citește un arbore binar și afișează-i diametrul.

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

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi afișează ce întoarce `diametru`. Tu scrii `diametru`.

### Date de intrare

- Linia 1: arborele, scris ca mai sus. Arborele are între 1 și 500 de noduri, fiecare valoare între -10^4 și 10^4.

### Rezultat

Un număr întreg: diametrul arborelui.

### Exemple

```
Intrare:
8 4 11 2 null 9 15

Ieșire:
4
```

Drumul `2`, `4`, `8`, `11`, `9` are 4 muchii, la fel ca cel care se termină la `15`.

```
Intrare:
1 2 null 3 4 5 null null 6

Ieșire:
4
```

Cel mai lung drum, `5`, `3`, `2`, `4`, `6`, nu trece prin rădăcină. Un drum prin rădăcină are cel mult 3 muchii:

```
        1
       /
      2
     / \
    3   4
   /     \
  5       6
```

```
Intrare:
42

Ieșire:
0
```

Un nod singur nu are nicio muchie.
