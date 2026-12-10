Un **strămoș** al unui nod e orice nod de pe drumul de la rădăcină până la el, inclusiv nodul însuși. **Cel mai jos strămoș comun** a două noduri e strămoșul pe care îl au amândouă și care stă cel mai jos. Citește un arbore binar și două valori din el și afișează valoarea celui mai jos strămoș comun al lor.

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

De data asta arborele nu e un arbore binar de căutare, unde valorile mai mici merg la stânga și cele mai mari la dreapta. O valoare nu-ți spune nimic despre locul nodului ei, așa că nu poți alege o parte comparând valori. Toate valorile din arbore sunt diferite.

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi afișează ce întoarce `stramos_comun`. Tu scrii `stramos_comun`, care primește rădăcina și cele două valori.

### Date de intrare

- Linia 1: un arbore binar, scris ca mai sus, cu 2 până la 500 de noduri, fiecare valoare între -10^4 și 10^4. Nu există două valori egale.
- Linia 2: două valori diferite `p` și `q`, amândouă din arbore, despărțite de un spațiu.

### Rezultat

Un număr întreg: valoarea celui mai jos strămoș comun al lui `p` și `q`.

### Exemple

```
Intrare:
1 2 3 4 5 6 7 null null 8 9
4 9

Ieșire:
2
```

```
          1
        /   \
       2     3
      / \   / \
     4   5 6   7
        / \
       8   9
```

Drumul în jos spre `4` și drumul spre `9` trec amândouă prin `1` și `2`, apoi se despart la `2`. Dacă ai compara valorile, ca într-un arbore binar de căutare, ai merge la dreapta lui `1`, departe de amândouă.

```
Intrare:
1 2 3 4 5 6 7 null null 8 9
8 7

Ieșire:
1
```

```
Intrare:
1 2 3 4 5 6 7 null null 8 9
5 9

Ieșire:
5
```

`5` e strămoș al lui `9` și al lui însuși.
