Patru echipe joacă fotbal în parc în fiecare duminică. Andrei scrie fiecare rezultat într-un fișier text pe telefon. La finalul sezonului vrea un clasament: echipele în ordine, de la cea mai bună la cea mai slabă, cu cifrele lor, ca în clasamentele de pe site-urile de sport.

Programul tău citește fișierul lui Andrei și afișează acest clasament.

**Datele de intrare** sunt un meci pe fiecare rând: prima echipă, scorul, a doua echipă. `Leii 2-1 Tigrii` înseamnă că Leii au dat 2 goluri și Tigrii 1. Iată un sezon întreg. Unele rânduri au greșeli, iar unul e gol:

```text
Leii 2-1 Tigrii
Ursii 0-0 Lupii
Tigrii 4-0 Ursii
Lupii 2-2 Leii
Leii 3-1 Ursii
Tigrii 1-1 Lupii
Ursii 2-1 Leii
Lupii 0-3 Tigrii
Leii 2:1 Lupii

Tigrii 2-2 Leii
Lupii 1-0 Ursii
Vulturii 1-0
Leii 1-1 Leii
```

**Rezultatul** pentru acest sezon, când programul e gata:

```text
Meciuri citite: 10
Linia 9 ignorata: Leii 2:1 Lupii
Linia 13 ignorata: Vulturii 1-0
Linia 14 ignorata: Leii 1-1 Leii

Loc  Echipa   M  V  E  I  GM  GP  Dif  Pct  Forma
  1  Tigrii   5  2  2  1  11   5   +6    8  EVE
  2  Leii     5  2  2  1  10   8   +2    8  VIE
  3  Lupii    5  1  3  1   4   6   -2    6  EIV
  4  Ursii    5  1  1  3   3   9   -6    4  IVI

Cea mai mare victorie: Tigrii 4-0 Ursii
Cele mai multe goluri: Tigrii 4-0 Ursii
Goluri pe meci: 2.80
```

Coloanele clasamentului:

| Coloana | Ce înseamnă                                                                 |
| ------- | --------------------------------------------------------------------------- |
| Loc     | locul echipei în clasament                                                  |
| M       | meciuri jucate                                                              |
| V       | victorii                                                                    |
| E       | egaluri: meciuri terminate cu același scor pentru ambele echipe             |
| I       | înfrângeri                                                                  |
| GM      | goluri marcate de echipă                                                    |
| GP      | goluri primite: golurile date de celelalte echipe împotriva ei              |
| Dif     | diferența de goluri: GM minus GP                                            |
| Pct     | puncte: 3 pentru o victorie, 1 pentru un egal, 0 pentru o înfrângere        |
| Forma   | ultimele trei rezultate ale echipei: `V` victorie, `E` egal, `I` înfrângere |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește sezonul. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D). Asta îi spune programului că nu mai vin rânduri, așa că poate afișa răspunsul.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte sezoane. Dacă trec toate, ai terminat proiectul.

## Citește toate rândurile

Nu știi câte rânduri are fișierul, așa că citește-le într-o buclă. Când nu mai sunt rânduri, `input()` se oprește cu o eroare numită `EOFError`. Prinde-o și ieși din buclă:

```python
while True:
    try:
        linie = input()
    except EOFError:
        break
```

Sari peste rândurile goale și păstrează-le pe celelalte într-o listă. Apoi afișează câte ai păstrat. Pentru sezonul de mai sus obții asta, pentru că în listă sunt încă și câteva rânduri greșite:

```text
Meciuri citite: 13
```

## Sari peste rândurile greșite

Andrei scrie repede pe un ecran mic, așa că unele rânduri sunt greșite. Un rând e un rezultat adevărat doar când:

- are exact trei cuvinte (`linie.split()` îți dă cuvintele)
- cele două echipe au nume diferite
- scorul e format din două numere întregi cu un `-` între ele, ca `2-1`

`"2".isdigit()` este `True`, iar `"doi".isdigit()` este `False`.

Păstrează doar rezultatele adevărate și numără doar pe ele. După numărătoare, afișează câte un rând pentru fiecare rând greșit, cu numărul lui din fișier. Primul rând este rândul 1, iar rândurile goale se numără și ele:

```text
Meciuri citite: 10
Linia 9 ignorata: Leii 2:1 Lupii
Linia 13 ignorata: Vulturii 1-0
Linia 14 ignorata: Leii 1-1 Leii
```

Rândul 9 are `:` în loc de `-`, rândul 13 are doar două cuvinte, iar pe rândul 14 Leii joacă împotriva Leilor.

## Numără pentru fiecare echipă

Acum treci prin rezultatele adevărate și numără, pentru fiecare echipă, cifrele din clasament: M, V, E, I, GM și GP. Un dicționar merge foarte bine: numele echipei e cheia, iar valoarea e un dicționar mic cu cifrele ei.

Fiecare meci schimbă două echipe. După `Leii 2-1 Tigrii`:

- Leii: M + 1, V + 1, GM + 2, GP + 1
- Tigrii: M + 1, I + 1, GM + 1, GP + 2

Păstrează și rezultatele fiecărei echipe ca un șir de litere, adăugând `V`, `E` sau `I` după fiecare meci. Ai nevoie de el pentru coloana Forma.

Ca să verifici pasul, afișează dicționarul, apoi șterge acel print. Pentru sezonul de mai sus, Leii au jucat 5 meciuri, au câștigat 2, au făcut 2 egaluri, au pierdut 1, au marcat 10 goluri și au primit 8.

## Ordonează echipele

O echipă primește 3 puncte pentru fiecare victorie și 1 punct pentru fiecare egal. Pune echipele în ordinea asta:

1. mai multe puncte întâi
2. la puncte egale, diferența de goluri (Dif) mai mare întâi
3. dacă și ea e egală, mai multe goluri marcate (GM) întâi
4. dacă totul e egal, după nume, de la A la Z

În sezonul de mai sus, Tigrii și Leii au amândouă câte 8 puncte. Tigrii sunt primii pentru că au diferența de goluri +6, iar Leii +2.

`sorted` cu o `key` care dă un tuplu ordonează după mai multe lucruri deodată. Un minus în fața unui număr îl ordonează de la mare la mic. De exemplu, jucătorii după scor, de la mare la mic, apoi după nume:

```python
sorted(jucatori, key=lambda j: (-scor[j], j))
```

## Afișează clasamentul

După numărătoare și rândurile ignorate, afișează un rând gol, apoi capul de tabel și câte un rând pentru fiecare echipă, în ordinea de la pasul trecut. Lasă deocamdată deoparte coloana Forma.

Coloanele trebuie să fie aliniate exact ca în rezultatul de sus, pentru că testele compară rezultatul tău caracter cu caracter:

| Coloana    | Lățime                                                          | Partea  |
| ---------- | --------------------------------------------------------------- | ------- |
| Loc        | 3                                                               | dreapta |
| Echipa     | cel mai lung nume de echipă, cel puțin 6 (lățimea lui `Echipa`) | stânga  |
| M, V, E, I | câte 2                                                          | dreapta |
| GM, GP     | câte 3                                                          | dreapta |
| Dif        | 4, mereu cu semn: `+6`, `-2`, `+0`                              | dreapta |
| Pct        | 4                                                               | dreapta |

Pune două spații după Loc și după Echipa, și câte un spațiu între celelalte coloane. Capul de tabel folosește aceleași lățimi.

f-string-urile pot face asta pentru tine:

- `f"{nume:<{latime}}"` adaugă spații după un nume până are `latime` caractere
- `f"{n:>3}"` adaugă spații înaintea unui număr până are 3 caractere
- `f"{dif:>+4}"` face la fel pentru 4 caractere și arată mereu semnul

Dacă niciun rând nu a fost un rezultat adevărat, afișează `Inca nu e clasament` după numărătoare și rândurile ignorate, și nimic altceva.

## Adaugă coloana Forma

Adaugă coloana Forma la finalul capului de tabel și al fiecărui rând, după două spații.

Forma înseamnă ultimele trei rezultate ale echipei, cel mai vechi primul. Tigrii au făcut egal, apoi au câștigat, apoi iar egal, așa că forma lor este `EVE`. O echipă care a jucat mai puțin de trei meciuri le arată pe cele pe care le are. `forma[-3:]` îți dă ultimele trei litere dintr-un șir.

## Cifrele sezonului

După clasament, afișează un rând gol și trei lucruri despre sezon:

```text
Cea mai mare victorie: Tigrii 4-0 Ursii
Cele mai multe goluri: Tigrii 4-0 Ursii
Goluri pe meci: 2.80
```

- **Cea mai mare victorie** este meciul cu cea mai mare diferență între cele două scoruri
- **Cele mai multe goluri** este meciul cu cele mai multe goluri ale ambelor echipe la un loc
- dacă două meciuri sunt egale, ia-l pe cel care apare primul în fișier: `Lupii 2-2 Leii` are și el 4 goluri, dar vine după `Tigrii 4-0 Ursii`
- **Goluri pe meci** înseamnă toate golurile sezonului împărțite la numărul de meciuri, cu două cifre după punct: 28 de goluri în 10 meciuri dau `2.80`. `f"{x:.2f}"` arată două cifre după punct
