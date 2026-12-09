În autobuz, spre școală, Ioana și prietenii ei joacă pe hârtie un joc cu cuvinte. Unul dintre ei se gândește la un cuvânt secret de cinci litere, iar ceilalți încearcă să-l ghicească. După fiecare încercare, cel care știe cuvântul marchează fiecare literă: litera bună pe locul bun, litera bună pe alt loc, sau o literă care nu e în cuvânt. Se ceartă des pe marcaje, mai ales când o literă apare de două ori în cuvânt. Tu vei scrie arbitrul: el marchează fiecare încercare după reguli și ține scorul.

**Datele de intrare** încep cu un rând cu cuvintele pe care le acceptă prietenii. Fiecare rând de după este un joc: cuvântul secret, două puncte, apoi încercările în ordinea în care au fost făcute:

```text
cuvinte: carne parte carte lapte salam copac capac cacao papuc alama lemne verde stele balon tipar
carte: carne parte carte
capac: papuc alama copac cacao abcde capa capac
verde: balon salam tipar lapte stele lemne carne
stele: lemne stele
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
Cuvinte: 15, jocuri: 4

Jocul 1
CARNE  GGG.G
PARTE  .GGGG
CARTE  GGGGG
Ghicit la incercarea 3
Litere care lipsesc: N, P

Jocul 2
PAPUC  .GG.G
ALAMA  Y.Y..
COPAC  G.GGG
CACAO  GGYG.
ABCDE  nu e cuvant
CAPA   nu e cuvant
CAPAC  GGGGG
Ghicit la incercarea 5
Litere care lipsesc: L, M, O, U

Jocul 3
BALON  .....
SALAM  .....
TIPAR  ....Y
LAPTE  ....G
STELE  ..Y.G
LEMNE  .G..G
Neghicit, cuvantul era VERDE
Litere care lipsesc: A, B, I, L, M, N, O, P, S, T

Jocul 4
LEMNE  YY..G
STELE  GGGGG
Ghicit la incercarea 2
Litere care lipsesc: M, N

Jucate: 4
Castigate: 75%
1: 0
2: # 1
3: # 1
4: 0
5: # 1
6: 0
```

Marcajele:

| Marcajul | Ce înseamnă                                |
| -------- | ------------------------------------------ |
| `G`      | verde: litera e în cuvânt, pe acest loc    |
| `Y`      | galben: litera e în cuvânt, dar pe alt loc |
| `.`      | litera nu e în cuvânt                      |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D), ca programul să știe că nu mai vin jocuri.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte jocuri. Dacă trec toate, ai terminat proiectul.

## Cuvintele și jocurile

Citește primul rând: cuvintele acceptate. Apoi citește jocurile până se termină datele de intrare: când nu mai sunt rânduri, `input()` se oprește cu o eroare numită `EOFError`.

Literele mici și mari nu contează: `Carne` și `carne` sunt același cuvânt. Arbitrul scrie fiecare cuvânt cu majuscule.

Afișează câte cuvinte și câte jocuri sunt:

```text
Cuvinte: 15, jocuri: 4
```

## Marchează o încercare

Scrie o funcție care marchează o încercare față de cuvântul secret. Ea dă câte un caracter pentru fiecare literă: `G`, `Y` sau `.`.

Pentru cuvântul secret `CARTE`:

- încercarea `PARTE` primește `.GGGG`
- încercarea `CARNE` primește `GGG.G`

## Litere care se repetă

Aici se ceartă prietenii. Cuvântul secret `CAPAC` are doi de `A`. Încercarea `ALAMA` are trei. Care dintre ei sunt galbeni? Jocurile adevărate folosesc regula asta:

1. întâi, marchează toate literele verzi
2. apoi numără literele cuvântului secret care nu sunt încă verzi
3. apoi treci prin încercare de la stânga la dreapta. O literă care nu e verde e galbenă dacă numărul ei e peste 0, iar tu scazi unu din număr. Când numărul e 0, primește `.`

Deci `ALAMA` față de `CAPAC` este `Y.Y..`: niciun `A` nu e pe locul lui, primii doi `A` iau cei doi `A` din `CAPAC`, iar al treilea nu mai găsește niciunul.

Iar `CACAO` față de `CAPAC` este `GGYG.`: primul `C` e verde, și asta lasă încă un `C` în `CAPAC`, cel de la final, așa că `C`-ul din mijloc e galben.

Aici te ajută un dicționar care numără literele.

## Un joc

Pentru fiecare joc, afișează un rând gol și `Jocul` cu numărul lui. Apoi afișează fiecare încercare cu marcajele ei, cu două spații între ele, până când cuvântul e găsit sau s-au folosit șase încercări. Apoi rezultatul:

```text
Jocul 1
CARNE  GGG.G
PARTE  .GGGG
CARTE  GGGGG
Ghicit la incercarea 3
```

Când cuvântul nu e găsit din șase încercări, jocul se termină cu `Neghicit, cuvantul era VERDE`. Încercările de după finalul unui joc nu contează.

## Încercări care nu se pun

O încercare care nu are cinci litere, sau care nu e în lista cuvintelor acceptate, nu primește marcaje și nu e una dintre cele șase:

```text
ABCDE  nu e cuvant
CAPA   nu e cuvant
```

Încercarea e aliniată la stânga pe cinci caractere, ca să rămână coloanele drepte.

## Litere de uitat

După fiecare joc, scrie literele din încercările lui marcate care nu sunt deloc în cuvântul secret. Ordonează-le de la A la Z și scrie-o pe fiecare o singură dată:

```text
Litere care lipsesc: N, P
```

Când nu e niciuna, afișează `Litere care lipsesc: niciuna`. Un set păstrează fiecare literă o singură dată.

## Scorul

După ultimul joc, afișează un rând gol, apoi:

- `Jucate:` și câte jocuri s-au jucat
- `Castigate:` și procentul de jocuri câștigate, rotunjit cu `round`
- câte un rând pentru fiecare număr de încercări, de la 1 la 6, cu câte jocuri au fost câștigate din atâtea încercări

```text
Jucate: 4
Castigate: 75%
1: 0
2: # 1
3: # 1
4: 0
5: # 1
6: 0
```

Un rând cu jocuri are numărul, două puncte, un spațiu, câte un `#` pentru fiecare joc, un spațiu și numărul de jocuri: trei jocuri câștigate din 4 încercări ar fi `4: ### 3`. Un rând fără jocuri are doar numărul, două puncte, un spațiu și `0`. Acum nimeni nu se mai ceartă în autobuz.
