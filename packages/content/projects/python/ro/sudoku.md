Bunicul Ion face sudoku din ziarul de duminică, cu creionul și guma. Acum i se obosesc ochii, și de două ori a stat o oră pe un careu care avea o greșeală din primul minut. Tu îi vei scrie un ajutor. El tastează careul așa cum e, iar programul îi spune dacă e o greșeală, completează căsuțele de care e sigur și rezolvă restul încercând cifre și luându-le înapoi când nu merg.

Un sudoku este un careu de 9 pe 9 căsuțe, format din nouă pătrate de 3 pe 3. Când e rezolvat, fiecare rând, fiecare coloană și fiecare pătrat are fiecare cifră de la 1 la 9 exact o dată.

**Datele de intrare** sunt careul: 9 rânduri de câte 9 caractere. O cifră este o căsuță completată, iar un `.` este una goală:

```text
53..7....
6..195...
.98....6.
8...6...3
4..8.3..1
7...2...6
.6....28.
...419..5
....8..79
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
5 3 . | . 7 . | . . .
6 . . | 1 9 5 | . . .
. 9 8 | . . . | . 6 .
------+-------+------
8 . . | . 6 . | . . 3
4 . . | 8 . 3 | . . 1
7 . . | . 2 . | . . 6
------+-------+------
. 6 . | . . . | 2 8 .
. . . | 4 1 9 | . . 5
. . . | . 8 . | . 7 9

Casute goale: 51
Casute sigure: 51
Incercari: 0

5 3 4 | 6 7 8 | 9 1 2
6 7 2 | 1 9 5 | 3 4 8
1 9 8 | 3 4 2 | 5 6 7
------+-------+------
8 5 9 | 7 6 1 | 4 2 3
4 2 6 | 8 5 3 | 7 9 1
7 1 3 | 9 2 4 | 8 5 6
------+-------+------
9 6 1 | 5 3 7 | 2 8 4
2 8 7 | 4 1 9 | 6 3 5
3 4 5 | 2 8 6 | 1 7 9
```

Câteva cuvinte pe care le vei întâlni:

| Cuvântul      | Ce înseamnă                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------- |
| pătrat        | unul dintre cele nouă pătrate de 3 pe 3 căsuțe                                                    |
| candidat      | o cifră care ar mai putea intra într-o căsuță goală: nu e încă în rândul, coloana sau pătratul ei |
| căsuță sigură | o căsuță goală cu un singur candidat                                                              |
| backtracking  | încerci o cifră, mergi mai departe și o iei înapoi dacă nu duce nicăieri                          |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește careul. Programul știe că citește 9 rânduri, așa că răspunde imediat ce ajunge ultimul rând.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte careuri, iar unele nu pot fi rezolvate. Dacă trec toate, ai terminat proiectul.

## Citește și arată careul

Citește cele 9 rânduri. Păstrează careul ca listă de 9 rânduri, în care fiecare rând e o listă de 9 numere, iar `0` e o căsuță goală.

Afișează careul ca în ziar: cifrele cu spații între ele, un `|` între pătrate și o linie între rândurile de pătrate. O căsuță goală se arată ca `.`:

```text
5 3 . | . 7 . | . . .
6 . . | 1 9 5 | . . .
. 9 8 | . . . | . 6 .
------+-------+------
8 . . | . 6 . | . . 3
```

Scrie asta ca funcție, pentru că vei afișa cu ea și careul rezolvat. Apoi afișează un rând gol.

## Găsește greșelile

O cifră poate apărea o singură dată în fiecare rând, fiecare coloană și fiecare pătrat. Rândurile sunt numerotate de la 1 la 9 de sus în jos, coloanele de la 1 la 9 de la stânga, iar pătratele de la 1 la 9 cum citești: pătratul 1 e sus în stânga, pătratul 3 sus în dreapta, pătratul 9 jos în dreapta.

Verifică întâi fiecare rând, apoi fiecare coloană, apoi fiecare pătrat. În fiecare, verifică cifrele de la 1 la 9. O cifră care apare de mai multe ori este o greșeală. Aici, al treilea rând are doi de 8:

```text
Greseli:
  Randul 3 are de 2 ori cifra 8
```

Pentru coloane și pătrate, rândul începe cu `Coloana` și `Patratul`. Un careu cu greșeli nu poate fi rezolvat, așa că programul se oprește după listă.

Poți face o listă cu cele 27 de grupuri (9 rânduri, 9 coloane, 9 pătrate), fiecare o listă cu cele 9 căsuțe ale lui, ca perechi (rând, coloană). Apoi o singură buclă le verifică pe toate.

## Ce ar putea merge aici

Când careul nu are greșeli, afișează câte căsuțe sunt goale:

```text
Casute goale: 51
```

Apoi scrie o funcție care dă candidații unei căsuțe goale: cifrele de la 1 la 9 care nu sunt încă în rândul, coloana sau pătratul ei. Pătratul căsuței de pe rândul `r` și coloana `c` începe la rândul `r // 3 * 3` și coloana `c // 3 * 3` (numărând de la 0). Fiecare pas următor folosește această funcție.

## Căsuțele sigure

Treci prin căsuțele goale cum citești, rând cu rând, de la stânga la dreapta. Când o căsuță are un singur candidat, scrie-l imediat, ca următoarele căsuțe să-l vadă deja. Când treci prin tot careul și nu completezi nimic, oprește-te. Afișează câte căsuțe ai completat așa:

```text
Casute sigure: 51
```

Pentru un sudoku ușor, ca cel de mai sus, asta rezolvă tot careul.

## Încearcă și ia înapoi

Un sudoku greu poate să nu aibă deloc căsuțe sigure. Rezolvă-l prin **backtracking**: o funcție care se apelează pe ea însăși (o funcție recursivă) și face asta:

1. găsește prima căsuță goală, cum citești. Dacă nu e niciuna, careul e rezolvat
2. încearcă fiecare candidat al acelei căsuțe, întâi pe cel mai mic: scrie cifra și se apelează pe ea însăși
3. dacă apelul rezolvă careul, se oprește. Dacă niciun candidat nu merge, golește din nou căsuța și spune că n-a reușit, ca apelul de dinaintea ei să încerce următoarea lui cifră

Numără fiecare cifră pe care o scrie această căutare. Afișează numărul, apoi un rând gol și careul rezolvat:

```text
Incercari: 0

5 3 4 | 6 7 8 | 9 1 2
```

Careul ușor nu are nevoie de nicio încercare. Unul greu poate avea nevoie de multe: `Incercari: 49558`. Fă căutarea exact în această ordine (după căsuțele sigure, prima căsuță goală, întâi cel mai mic candidat), ca numărul tău să fie același cu cel din teste. Chiar și cincizeci de mii de încercări îi iau lui Python cam o secundă.

## Fără soluție

Un careu poate să nu aibă nicio greșeală și totuși să nu aibă soluție: la un moment dat o căsuță nu are niciun candidat. Atunci căutarea eșuează chiar de la început. Afișează câte încercări a făcut și spune asta:

```text
Incercari: 0
Nu are solutie
```

Acum bunicul își verifică careul înainte să înceapă.
