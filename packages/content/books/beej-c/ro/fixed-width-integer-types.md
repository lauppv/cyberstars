# 37 Tipuri întregi cu lățime fixă {#37-fixed-width-integer-types}

C are toate tipurile alea de întregi mici, mai mari și cele mai mari, ca
`int` și `long` și așa mai departe. Și te poți uita în [secțiunea despre
limite](types-ii-way-more-types.md#143-more-integer-types-short-long-long-long) ca să vezi care e cel mai mare int cu `INT_MAX` și
așa mai departe.

Cât de mari sunt tipurile astea? Adică, câți bytes ocupă? Am putea folosi
`sizeof` ca să aflăm răspunsul.

Dar dacă aș vrea să merg invers? Dacă aș avea nevoie de un tip care să aibă
exact 32 de biți (4 bytes), sau cel puțin 16 biți, sau ceva de genul ăsta?

Cum putem declara un tip care să aibă o anumită mărime?

Header-ul `<stdint.h>` ne dă o cale.

## 37.1 Tipurile cu mărime în biți {#371-the-bit-sized-types}

Atât pentru întregii cu semn, cât și pentru cei fără semn, putem specifica
un tip care are un anumit număr de biți, cu niște rezerve, desigur.

Și sunt trei clase principale de astfel de tipuri (în exemplele astea, `N`
ar fi înlocuit cu un anumit număr de biți):

- Întregi care au exact o anumită mărime (`intN_t`)
- Întregi care au cel puțin o anumită mărime (`int_leastN_t`)
- Întregi care au cel puțin o anumită mărime și sunt cât se poate de rapizi
  (`int_fastN_t`)[^1]

Cu cât e mai rapid `fast`? Categoric poate puțin mai rapid. Probabil.
Specificația nu spune cu cât mai rapid, doar că vor fi cei mai rapizi pe
arhitectura respectivă. Totuși, majoritatea compilatoarelor C sunt destul de
bune, așa că probabil vei vedea asta folosit doar în locuri unde trebuie
garantată viteza maximă posibilă (în loc să speri doar că compilatorul
produce cod al naibii de rapid, ceea ce și face).

În fine, tipurile astea de numere fără semn au un `u` în față, ca să le
deosebești.

De exemplu, tipurile astea au semnificația corespunzătoare de mai jos:

```c
int32_t w;        // w is exactly 32 bits, signed
uint16_t x;       // x is exactly 16 bits, unsigned

int_least8_t y;   // y is at least 8 bits, signed

// z is the fastest representation at least 64 bits, unsigned:
uint_fast64_t z;
```

Tipurile următoare sunt garantat definite:

```c
int_least8_t      uint_least8_t
int_least16_t     uint_least16_t
int_least32_t     uint_least32_t
int_least64_t     uint_least64_t

int_fast8_t       uint_fast8_t
int_fast16_t      uint_fast16_t
int_fast32_t      uint_fast32_t
int_fast64_t      uint_fast64_t
```

Ar putea exista și altele, cu alte lățimi, dar alea sunt opționale.

Hei! Unde sunt tipurile fixe, ca `int16_t`? Se pare că alea sunt complet
opționale… dacă nu sunt îndeplinite anumite condiții[^2]. Și dacă ai un
sistem de calcul modern, obișnuit, ca toate celelalte, condițiile alea sunt
probabil îndeplinite. Iar dacă sunt, vei avea tipurile astea:

```c
int8_t      uint8_t
int16_t     uint16_t
int32_t     uint32_t
int64_t     uint64_t
```

Ar putea fi definite și alte variante, cu alte lățimi, dar sunt opționale.

## 37.2 Tipul întreg de mărime maximă {#372-maximum-integer-size-type}

Există un tip pe care îl poți folosi și care ține cei mai mari întregi care
pot fi reprezentați pe sistem, atât cu semn, cât și fără semn:

```c
intmax_t
uintmax_t
```

Folosește tipurile astea când vrei să mergi cât de mare se poate.

Evident, valorile din orice alte tipuri întregi cu același semn vor încăpea,
neapărat, în tipul ăsta.

## 37.3 Cum folosești constante de mărime fixă {#373-using-fixed-size-constants}

Dacă ai o constantă pe care vrei s-o faci să încapă într-un anumit număr de
biți, poți folosi macro-urile astea ca să adaugi automat sufixul potrivit la
număr (de exemplu `22L` sau `3490ULL`).

```c
INT8_C(x)     UINT8_C(x)
INT16_C(x)    UINT16_C(x)
INT32_C(x)    UINT32_C(x)
INT64_C(x)    UINT64_C(x)
INTMAX_C(x)   UINTMAX_C(x)
```

Din nou, astea merg doar cu valori întregi constante.

De exemplu, putem folosi unul dintre ele ca să atribuim valori constante,
cam așa:

```c
uint16_t x = UINT16_C(12);
intmax_t y = INTMAX_C(3490);
```

## 37.4 Limitele întregilor de mărime fixă {#374-limits-of-fixed-size-integers}

Avem definite și niște limite, ca să poți afla valorile maxime și minime
pentru tipurile astea:

```c
INT8_MAX           INT8_MIN           UINT8_MAX
INT16_MAX          INT16_MIN          UINT16_MAX
INT32_MAX          INT32_MIN          UINT32_MAX
INT64_MAX          INT64_MIN          UINT64_MAX

INT_LEAST8_MAX     INT_LEAST8_MIN     UINT_LEAST8_MAX
INT_LEAST16_MAX    INT_LEAST16_MIN    UINT_LEAST16_MAX
INT_LEAST32_MAX    INT_LEAST32_MIN    UINT_LEAST32_MAX
INT_LEAST64_MAX    INT_LEAST64_MIN    UINT_LEAST64_MAX

INT_FAST8_MAX      INT_FAST8_MIN      UINT_FAST8_MAX
INT_FAST16_MAX     INT_FAST16_MIN     UINT_FAST16_MAX
INT_FAST32_MAX     INT_FAST32_MIN     UINT_FAST32_MAX
INT_FAST64_MAX     INT_FAST64_MIN     UINT_FAST64_MAX

INTMAX_MAX         INTMAX_MIN         UINTMAX_MAX
```

Reține că `MIN` pentru toate tipurile fără semn e `0`, așa că, pe cale de
consecință, nu există niciun macro pentru el.

## 37.5 Specificatori de format {#375-format-specifiers}

Ca să afișezi tipurile astea, trebuie să-i dai lui `printf()` specificatorul
de format potrivit. (Și aceeași problemă o ai când citești date de intrare
cu `scanf()`.)

Dar de unde să știi ce mărime au tipurile pe dedesubt? Din fericire, încă o
dată, C ne dă niște macro-uri care ne ajută cu asta.

Toate astea se găsesc în `<inttypes.h>`.

Acum, avem o grămadă de macro-uri. O adevărată explozie de complexitate de
macro-uri. Așa că n-o să le mai înșir pe fiecare în parte și o să pun doar
litera mică `n` în locul în care ar trebui să pui `8`, `16`, `32` sau `64`,
în funcție de ce ai nevoie.

Hai să ne uităm la macro-urile pentru afișarea întregilor cu semn:

```c
PRIdn    PRIdLEASTn    PRIdFASTn    PRIdMAX
PRIin    PRIiLEASTn    PRIiFASTn    PRIiMAX
```

Caută tiparele de acolo. Poți vedea că există variante pentru tipurile fixe,
least, fast și max.

Și mai ai și un `d` mic și un `i` mic. Ele corespund specificatorilor de
format `%d` și `%i` ai lui `printf()`.

Deci, dacă am ceva de tipul:

```c
int_least16_t x = 3490;
```

îl pot afișa cu specificatorul de format echivalent lui `%d` folosind
`PRIdLEAST16`.

Dar cum? Cum folosim macro-ul ăsta?

În primul rând, macro-ul ăsta dă un string care conține litera sau literele
pe care trebuie să le folosească `printf()` ca să afișeze tipul ăla. De
exemplu, ar putea fi `"d"` sau `"ld"`.

Așa că tot ce avem de făcut e să-l punem în string-ul de format din apelul
lui `printf()`.

Ca să facem asta, putem profita de un lucru despre C pe care poate l-ai
uitat: literalii string alăturați sunt concatenați automat într-un singur
string. De exemplu:

```c
printf("Hello, " "world!\n");   // Prints "Hello, world!"
```

Și cum macro-urile astea sunt literali string, le putem folosi așa:

```c numbers
#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void)
{
    int_least16_t x = 3490;

    printf("The value is %" PRIdLEAST16 "!\n", x);
}
```

Avem și o grămadă de macro-uri pentru afișarea tipurilor fără semn:

```c
PRIon    PRIoLEASTn    PRIoFASTn    PRIoMAX
PRIun    PRIuLEASTn    PRIuFASTn    PRIuMAX
PRIxn    PRIxLEASTn    PRIxFASTn    PRIxMAX
PRIXn    PRIXLEASTn    PRIXFASTn    PRIXMAX
```

În cazul ăsta, `o`, `u`, `x` și `X` corespund specificatorilor de format
documentați la `printf()`.

Și, ca înainte, `n`-ul mic trebuie înlocuit cu `8`, `16`, `32` sau `64`.

Dar tocmai când crezi că te-ai săturat de macro-uri, se pare că avem un set
complet, complementar, și pentru `scanf()`!

```c
SCNdn    SCNdLEASTn    SCNdFASTn    SCNdMAX
SCNin    SCNiLEASTn    SCNiFASTn    SCNiMAX
SCNon    SCNoLEASTn    SCNoFASTn    SCNoMAX
SCNun    SCNuLEASTn    SCNuFASTn    SCNuMAX
SCNxn    SCNxLEASTn    SCNxFASTn    SCNxMAX
```

Ține minte: când vrei să afișezi un tip întreg de mărime fixă cu `printf()`
sau `scanf()`, ia specificatorul de format corespunzător corect din
`<inttypes.h>`.

[^1]: Unele arhitecturi au date de diverse mărimi cu care procesorul și
    memoria RAM pot lucra mai repede decât cu altele. În cazurile astea,
    dacă ai nevoie de cel mai rapid număr pe 8 biți, s-ar putea să-ți dea în
    schimb un tip pe 16 sau 32 de biți, pentru că pur și simplu e mai rapid.
    Deci, cu asta, nu vei ști cât de mare e tipul, dar va fi cel puțin atât
    de mare cât spui tu.

[^2]: Mai exact, sistemul are întregi pe 8, 16, 32 sau 64 de biți, fără
    padding, care folosesc reprezentarea în complement față de doi, caz în
    care varianta `intN_t` pentru numărul acela de biți *trebuie* să fie
    definită.
