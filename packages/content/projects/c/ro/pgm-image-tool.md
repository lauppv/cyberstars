Muzeul orașului își scanează fotografiile vechi alb-negru. Calculatorul de lângă scanner nu are ecran pentru imagini, doar un terminal. Scanările ies ca fișiere PGM, cel mai simplu format de imagine care există: o listă de numere, câte unul pentru fiecare pixel. Tu vei scrie în C unealta de care muzeul are nevoie pe acel calculator. Ea citește o scanare, arată o mică previzualizare din caractere, repară imaginea (o face negativ, o luminează, o întoarce, o decupează, o estompează) și o salvează.

**Cum funcționează.** Programul citește întâi o imagine, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După imagine și după fiecare comandă pe care o tastezi vine răspunsul programului:

```text
P2
8 6
255
0 0 0 0 0 0 0 0
0 60 60 60 200 200 200 0
0 60 255 60 200 255 200 0
0 60 60 60 200 200 200 0
0 120 120 120 120 120 120 0
0 0 0 0 0 0 0 0
Imagine 8x6, maxim 255
oglindeste
Oglindita
arata
........
.###:::.
.#@#:@:.
.###:::.
.======.
........
oglindeste
Oglindita
roteste
Rotita, acum 6x8
arata
......
.=:::.
.=:@:.
.=:::.
.=###.
.=#@#.
.=###.
......
roteste
Rotita, acum 8x6
roteste
Rotita, acum 6x8
roteste
Rotita, acum 8x6
decupeaza 1 1 6 4
Decupata la 6x4
arata
:::###
:@:#@#
:::###
======
estompeaza
Estompata
arata
--=+##
-:=+##
--=+**
---=++
salveaza rezultat.pgm
Salvata in rezultat.pgm
cat rezultat.pgm
P2
6 4
255
108 92 139 162 209 213
92 81 128 159 206 209
112 101 132 148 179 182
90 90 113 136 160 160
statistici
Cel mai inchis 81, cel mai luminos 213, media 141
inchis: 0
mediu inchis: 9
mediu deschis: 11
deschis: 4
iesire
La revedere
```

Comenzile:

| Comanda                                 | Ce face                                                                 |
| --------------------------------------- | ----------------------------------------------------------------------- |
| `arata`                                 | desenează imaginea din caractere                                        |
| `inverseaza`                            | face negativul: negrul devine alb                                       |
| `lumineaza <cantitate>`                 | face imaginea mai luminoasă, sau mai întunecată cu o cantitate negativă |
| `oglindeste`                            | oglindește imaginea de la stânga la dreapta                             |
| `roteste`                               | întoarce imaginea un sfert spre dreapta                                 |
| `decupeaza <x> <y> <latime> <inaltime>` | păstrează doar un dreptunghi din imagine                                |
| `estompeaza`                            | face imaginea mai moale                                                 |
| `statistici`                            | dă cifre despre imagine                                                 |
| `salveaza <fisier>`                     | salvează imaginea într-un fișier                                        |
| `cat <fisier>`                          | afișează un fișier, ca la comanda `cat` din Linux                       |
| `iesire`                                | oprește programul                                                       |

**Ca să încerci programul**, apasă Rulează, lipește imaginea în caseta cu rezultatul, apoi tastează comenzile una câte una. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur fișier C. Fiecare pas adaugă o comandă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte scanări. Dacă trec toate, ai terminat proiectul.

## Citește imaginea

Datele de intrare încep cu o imagine în forma text a formatului PGM, `P2`:

1. cuvântul `P2`
2. lățimea și înălțimea
3. cea mai mare valoare pe care o poate avea un pixel, aici 255 pentru alb
4. cât de luminos e fiecare pixel, rând cu rând, de sus în jos. 0 e negru

```text
P2
8 6
255
0 0 0 0 0 0 0 0
0 60 60 60 200 200 200 0
0 60 255 60 200 255 200 0
0 60 60 60 200 200 200 0
0 120 120 120 120 120 120 0
0 0 0 0 0 0 0 0
```

Citește totul cu `scanf`. Nu știi mărimea înainte s-o citești, așa că ia memoria pentru pixeli cu `malloc` după ce o afli: `latime * inaltime` int-uri, un rând după altul. Pixelul de la `(x, y)` e atunci la `y * latime + x`. O funcție mică ce îți dă adresa lui te scutește de mult scris.

Afișează `Imagine 8x6, maxim 255`. Când primul cuvânt nu e `P2`, afișează `Nu e o imagine P2` și oprește-te. Când pixelii se termină prea devreme, afișează `Imaginea se termina prea devreme` și oprește-te.

Apoi citește comenzi până la `iesire`, afișează `La revedere` și eliberează pixelii cu `free` înainte să se termine programul. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: picteaza` și sari peste restul rândului lui.

## O previzualizare

`arata` desenează imaginea cu aceste caractere, de la întunecat la luminos: `.,:-=+*#%@`. Un pixel primește caracterul de pe locul `luminozitate * 9 / maxim` din acest șir:

```text
arata
........
.:::###.
.:@:#@#.
.:::###.
.======.
........
```

Vezi două pătrate, cel din stânga închis și cel din dreapta deschis, fiecare cu un pixel luminos în mijloc, deasupra unei linii gri.

## Inversează și luminează

- `inverseaza` schimbă fiecare pixel în `maxim - pixel`, așa că negrul devine alb. Un negativ scanat devine o fotografie. Afișează `Inversata`
- `lumineaza <cantitate>` adună cantitatea la fiecare pixel. O cantitate negativă îl face mai întunecat. Niciun pixel nu poate coborî sub 0 sau urca peste cea mai mare valoare, așa că un pixel care ar trece de ele se oprește acolo: spunem că e tăiat. Afișează câți pixeli au fost tăiați:

```text
lumineaza 100
Luminata cu 100, pixeli taiati: 10
arata
--------
-+++@@@-
-+@+@@@-
-+++@@@-
-######-
--------
```

Tăierea pierde informație. Luminează cu 100 și apoi întunecă cu 100, iar pixelii tăiați nu se mai întorc la fel. De aceea uneltele adevărate păstrează prima imagine.

## Oglindește și rotește

- `oglindeste` oglindește imaginea de la stânga la dreapta: schimbă între ei pixelii din fiecare rând, în aceeași memorie. Afișează `Oglindita`
- `roteste` întoarce imaginea un sfert spre dreapta. Imaginea își schimbă forma, din 8x6 în 6x8. Așa că construiește imaginea întoarsă în memorie nouă, apoi eliberează cu `free` pixelii vechi și păstrează-i pe cei noi. Pixelul de la `(x, y)` merge la `(inaltime - 1 - y, x)` în imaginea nouă

```text
roteste
Rotita, acum 6x8
arata
......
.=:::.
.=:@:.
.=:::.
.=###.
.=#@#.
.=###.
......
```

Patru rotiri aduc imaginea înapoi cum era.

## Decupează

`decupeaza <x> <y> <latime> <inaltime>` păstrează doar un dreptunghi din imagine. Colțul lui din stânga sus e la `(x, y)`. Construiește-l tot în memorie nouă:

```text
decupeaza 1 1 6 4
Decupata la 6x4
arata
:::###
:@:#@#
:::###
======
```

Când dreptunghiul nu încape în imagine, afișează `Nu incape in 6x4` și nu schimba nimic.

## Estompează

Scanările vechi au pete mici. `estompeaza` schimbă fiecare pixel în media lui și a vecinilor lui: pătratul de 3 pe 3 pixeli din jurul lui. La margini, numără doar vecinii care există. Fiecare medie trebuie să folosească valorile **vechi**, așa că scrie pixelii noi în memorie nouă și schimbă-le la final:

```text
estompeaza
Estompata
arata
--=+##
-:=+##
--=+**
---=++
```

Mediile sunt numere întregi: împărțirea întreagă le rotunjește în jos.

## Statistici

`statistici` dă cifre despre imagine: cel mai închis pixel, cel mai luminos pixel, media (rotunjită în jos) și câți pixeli sunt în fiecare sfert al valorilor. `pixel * 4 / (maxim + 1)` dă sfertul: 0 este `inchis`, 1 `mediu inchis`, 2 `mediu deschis`, 3 `deschis`:

```text
statistici
Cel mai inchis 81, cel mai luminos 213, media 141
inchis: 0
mediu inchis: 9
mediu deschis: 11
deschis: 4
```

Când aproape toți pixelii sunt într-un singur sfert, scanarea trebuie făcută mai luminoasă sau mai întunecată.

## Salvează

`salveaza <fisier>` scrie imaginea ca fișier PGM: `P2`, mărimea, cea mai mare valoare, apoi câte un rând pentru fiecare rând al imaginii, cu pixelii despărțiți de un spațiu. Afișează `Salvata in rezultat.pgm`, sau `Nu pot scrie ...` când fișierul nu poate fi deschis.

Adaugă `cat <fisier>`, care afișează un fișier rând cu rând cu `fgets`, ca să-l poți verifica (`Nu pot citi ...` când nu poate fi deschis):

```text
cat rezultat.pgm
P2
6 4
255
108 92 139 162 209 213
92 81 128 159 206 209
112 101 132 148 179 182
90 90 113 136 160 160
```

Programul tău poate citi fișierul pe care l-a scris, așa că muzeul poate repara o scanare în mai multe zile.

La final, verifică și comenzile tastate greșit: `lumineaza mult` afișează `Folosire: lumineaza <cantitate>`, iar un `decupeaza` fără patru numere afișează `Folosire: decupeaza <x> <y> <latime> <inaltime>`.
