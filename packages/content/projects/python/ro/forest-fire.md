Oamenii care au grijă de un parc național din Carpați vor să afle ce ar face un incendiu în pădurea lor, înainte să vină vara. Îți dau harta unei bucăți de pădure, vântul și locul de unde ar putea porni focul. Programul tău arată focul pas cu pas: trece din copac în copac, vântul îl împinge mai departe, iar apa îl oprește.

**Datele de intrare** încep cu un rând cu trei numere: înălțimea hărții, lățimea ei și cel mult câți pași să arăți. Al doilea rând este vântul. Apoi vine harta, câte un rând pe fiecare linie:

```text
3 5 5
vant: niciunul
CCCCC
CCFCC
CCCCC
```

Literele hărții:

| Litera | Ce este                                                      |
| ------ | ------------------------------------------------------------ |
| `C`    | un copac                                                     |
| `F`    | un copac în flăcări                                          |
| `.`    | pământ fără copac                                            |
| `#`    | apă                                                          |
| `x`    | cenușă: un copac care a ars (apare pe măsură ce trece focul) |

Vântul este `nord`, `sud`, `est`, `vest` sau `niciunul`.

**Rezultatul** pentru aceste date, când programul e gata:

```text
Padure 3x5, 15 copaci, vant: niciunul
CCCCC
CCFCC
CCCCC

Pasul 1
CCFCC
CFxFC
CCFCC

Pasul 2
CFxFC
FxxxF
CFxFC

Pasul 3
FxxxF
xxxxx
FxxxF

Pasul 4
xxxxx
xxxxx
xxxxx

Arsi: 15 din 15 (100%)
In picioare: 0
Focul s-a stins dupa 4 pasi
```

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D).

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte păduri. Dacă trec toate, ai terminat proiectul.

## Harta

Citește primul rând și vântul, apoi rândurile hărții. Păstrează harta ca listă de rânduri, în care fiecare rând e o listă de caractere, ca să poți schimba mai târziu o căsuță.

Afișează un rând despre pădure, apoi harta așa cum e. Copacii îi numără și pe cei în flăcări:

```text
Padure 3x5, 15 copaci, vant: niciunul
CCCCC
CCFCC
CCCCC
```

Pentru un singur copac, scrie `1 copac`. De la 20 în sus punem „de”: `48 de copaci`. Regula ține de ultimele două cifre: `101 copaci`, dar `120 de copaci`.

## Un pas

Într-un pas, toate căsuțele se schimbă în același timp:

- un copac în flăcări arde de tot: devine cenușă (`x`)
- un copac lângă un copac în flăcări ia foc (`F`). Lângă înseamnă deasupra, dedesubt, la stânga sau la dreapta, nu pe colț

Fiecare căsuță se uită doar la harta așa cum era **înainte** de pas. Ai grijă aici: dacă schimbi harta în timp ce treci prin ea, un copac care tocmai a luat foc le dă foc vecinilor în același pas, iar focul traversează toată pădurea dintr-odată.

Așa că fă întâi o **copie** a hărții (`[rand[:] for rand in padure]`). Citește din harta veche, scrie în copie și folosește copia pentru pasul următor.

## Pas după pas

După prima hartă, afișează un rând gol, `Pasul 1` și harta de după acel pas. Fă la fel pentru fiecare pas următor. Oprește-te când niciun copac nu mai e în flăcări, sau când ai făcut numărul maxim de pași de pe primul rând:

```text
Pasul 1
CCFCC
CFxFC
CCFCC
```

## Vântul

Vântul duce bucățele de foc. Când bate vântul, un copac ia foc și când căsuța aflată la **două** căsuțe de el, pe partea din care vine vântul, e în flăcări. Nu contează ce e între ele: un gol între copaci nu oprește focul.

Vântul poartă numele direcției în care merge. Un vânt `est` merge spre est, deci vine dinspre vest: un copac ia foc când căsuța aflată cu două locuri la **stânga** lui e în flăcări.

Iată primul pas al unei păduri cu vânt `est`:

```text
CCCC.CCCCC        CFCC.CCCCC
CFCC.CC#CC        FxFF.CC#CC
CCCC..C#CC   ->   CFCC..C#CC
```

A luat foc și copacul aflat la două căsuțe în dreapta focului. Un dicționar care îi dă fiecărui vânt direcția lui, ca `'est': (0, 1)`, face codul scurt.

## Apa

Vântul nu poate duce focul peste apă: când căsuța dintre foc și copac e `#`, copacul nu ia foc din cauza vântului. Focul nu arde niciodată apa sau pământul fără copac.

## Raportul

După ultimul pas, afișează un rând gol și trei rânduri:

```text
Arsi: 15 din 15 (100%)
In picioare: 0
Focul s-a stins dupa 4 pasi
```

- **Arsi**: câți copaci au ars (cenușă, sau încă în flăcări) din toți copacii, și procentul rotunjit cu `round`
- **In picioare**: câți copaci sunt încă verzi
- ultimul rând este unul dintre aceste trei:
  - `Focul s-a stins dupa 4 pasi` când niciun copac nu mai e în flăcări (`1 pas` pentru unul, `20 de pasi` ca la copaci)
  - `Inca arde dupa 5 pasi` când s-a ajuns la numărul maxim de pași și unii copaci încă ard
  - `Nu a fost niciun foc` când pe hartă nu era niciun foc la început

O pădure fără niciun copac afișează `Arsi: 0 din 0 (0%)`.
