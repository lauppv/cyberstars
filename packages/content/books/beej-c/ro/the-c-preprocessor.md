# 19 Preprocesorul C {#19-the-c-preprocessor}

Înainte să fie compilat, programul tău trece de fapt printr-o fază numită
*preprocesare*. E aproape ca și cum ar exista un limbaj *peste* limbajul C,
care rulează primul. Iar el produce codul C, care apoi e compilat.

Am văzut deja un pic din asta cu `#include`! Ăla e preprocesorul C! Acolo
unde vede directiva, include fișierul numit fix în locul ăla, exact ca și
cum l-ai fi scris tu acolo. Și *abia apoi* compilatorul construiește totul.

Dar se pare că e mult mai puternic decât doar să poată include lucruri. Poți
defini *macro-uri* care sunt înlocuite… și chiar macro-uri care primesc
argumente!

## 19.1 `#include` {#191-include}

Să începem cu cel pe care l-am văzut deja de o grămadă de ori. Ăsta e,
desigur, un mod de a include alte surse în sursa ta. Se folosește foarte
des cu fișiere header.

Deși specificația permite tot felul de comportamente pentru `#include`, noi
vom lua o abordare mai pragmatică și vom vorbi despre cum funcționează pe
toate sistemele pe care le-am văzut vreodată.

Putem împărți fișierele header în două categorii: de sistem și locale.
Lucrurile care vin la pachet, cum ar fi `stdio.h`, `stdlib.h`, `math.h` și
așa mai departe, le poți include cu paranteze unghiulare:

```c
#include <stdio.h>
#include <stdlib.h>
```

Parantezele unghiulare îi spun lui C: „Hei, nu căuta fișierul ăsta header
în directorul curent – caută în schimb în directorul de include al
sistemului.”

Ceea ce, desigur, înseamnă că trebuie să existe și un mod de a include
fișiere locale din directorul curent. Și există: cu ghilimele duble:

```c
#include "myheader.h"
```

Sau, foarte probabil, poți căuta în directoare relative folosind slash-uri
și puncte, așa:

```c
#include "mydir/myheader.h"
#include "../someheader.py"
```

Nu folosi backslash (`\`) ca separator de cale în `#include`! E
comportament nedefinit! Folosește doar slash (`/`), chiar și pe Windows.

Pe scurt, folosește paranteze unghiulare (`<` și `>`) pentru include-urile
de sistem și ghilimele duble (`"`) pentru include-urile tale personale.

## 19.2 Macro-uri simple {#192-simple-macros}

Un *macro* e un identificator care e *expandat* într-o altă bucată de cod
înainte ca măcar compilatorul să-l vadă. Gândește-te la el ca la un
substituent – când preprocesorul vede unul dintre identificatorii ăștia, îl
înlocuiește cu o altă valoare pe care ai definit-o tu.

Facem asta cu `#define` (citit de obicei „pound define” sau poate „hash
define”, dar rar, dacă vreodată, „octothorpe define”). Iată un exemplu:

```c numbers
#include <stdio.h>

#define HELLO "Hello, world"
#define PI 3.14159

int main(void)
{
    printf("%s, %f\n", HELLO, PI);
}
```

Pe liniile 3 și 4 am definit câteva macro-uri. Oriunde apar ele mai departe
în cod (linia 8), vor fi înlocuite cu valorile definite.

Din perspectiva compilatorului C, e exact ca și cum am fi scris asta, în
schimb:

```c numbers
#include <stdio.h>

int main(void)
{
    printf("%s, %f\n", "Hello, world", 3.14159);
}
```

Vezi cum `HELLO` a fost înlocuit cu `"Hello, world"` și `PI` a fost
înlocuit cu `3.14159`? Din perspectiva compilatorului, e ca și cum valorile
alea ar fi apărut fix acolo în cod.

Reține că macro-urile nu au un tip anume, *per se*. Tot ce se întâmplă de
fapt e că sunt înlocuite cu totul cu ce au fost definite prin
`#define`. Dacă codul C rezultat nu e valid, compilatorul o să vomite.

Poți defini și un macro fără valoare:

```c
#define EXTRA_HAPPY
```

în cazul ăsta, macro-ul există și e definit, dar e definit ca nimic. Deci
oriunde apare în text va fi pur și simplu înlocuit cu nimic. O să vedem mai
târziu la ce folosește asta.

Prin convenție, numele de macro-uri se scriu `ALL_CAPS` (cu majuscule),
chiar dacă tehnic nu e obligatoriu.

Per total, asta îți dă un mod de a defini valori constante care sunt practic
globale și pot fi folosite *oriunde*. Chiar și în locurile unde o variabilă
`const` nu merge, de exemplu la `switch` în `case`-uri și la lungimile fixe
ale array-urilor.

Acestea fiind spuse, pe internet se dau lupte aprige pe tema dacă o
variabilă `const` cu tip e mai bună decât un macro `#define` în cazul
general.

Se poate folosi și ca să înlocuiești sau să modifici cuvinte cheie, un
concept complet străin pentru `const`, deși practica asta ar trebui
folosită cu măsură.

## 19.3 Compilarea condiționată {#193-conditional-compilation}

Poți face preprocesorul să decidă dacă să-i dea sau nu compilatorului
anumite blocuri de cod sau pur și simplu să le scoată complet înainte de
compilare.

Facem asta practic împachetând codul în blocuri condiționale, asemănătoare
cu instrucțiunile `if`-`else`.

### 19.3.1 Dacă e definit, `#ifdef` și `#endif` {#1931-if-defined-ifdef-and-endif}

Mai întâi, hai să încercăm să compilăm un anumit cod în funcție de dacă un
macro e măcar definit sau nu.

```c numbers
#include <stdio.h>

#define EXTRA_HAPPY

int main(void)
{

#ifdef EXTRA_HAPPY
    printf("I'm extra happy!\n");
#endif

    printf("OK!\n");
}
```

În exemplul ăsta definim `EXTRA_HAPPY` (ca nimic, dar *este* definit), apoi
pe linia 8 verificăm dacă e definit cu o directivă `#ifdef`. Dacă e
definit, codul care urmează va fi inclus până la `#endif`.

Deci, fiindcă e definit, codul va fi inclus la compilare și ieșirea va fi:

```text
I'm extra happy!
OK!
```

Dacă am pune `#define`-ul într-un comentariu, așa:

```c
//#define EXTRA_HAPPY
```

atunci n-ar mai fi definit, iar codul n-ar mai fi inclus la compilare. Și
ieșirea ar fi doar:

```text
OK!
```

E important să ții minte că deciziile astea se iau la compilare! Codul
chiar e compilat sau scos, în funcție de condiție. Spre deosebire de o
instrucțiune `if` obișnuită, care e evaluată în timp ce programul rulează.

### 19.3.2 Dacă nu e definit, `#ifndef` {#1932-if-not-defined-ifndef}

Există și varianta negativă a lui „dacă e definit”: „dacă nu e definit”,
adică `#ifndef`. Am putea schimba exemplul anterior ca să afișeze lucruri
diferite în funcție de dacă ceva a fost definit sau nu:

```c numbers=8
#ifdef EXTRA_HAPPY
    printf("I'm extra happy!\n");
#endif

#ifndef EXTRA_HAPPY
    printf("I'm just regular\n");
#endif
```

O să vedem un mod mai curat de a face asta în secțiunea următoare.

Ca să legăm totul de fișierele header, am văzut cum putem face ca un fișier
header să fie inclus o singură dată, împachetându-l în directive de
preprocesor ca acestea:

```c
#ifndef MYHEADER_H  // First line of myheader.h
#define MYHEADER_H

int x = 12;

#endif  // Last line of myheader.h
```

Asta arată cum un macro persistă de la un fișier la altul și peste mai
multe `#include`-uri. Dacă nu e încă definit, hai să-l definim și să
compilăm tot fișierul header.

Dar data viitoare când e inclus, vedem că `MYHEADER_H` *este* definit, așa
că nu mai trimitem fișierul header compilatorului – practic, e scos.

### 19.3.3 `#else` {#1933-else}

Dar asta nu e tot ce putem face! Mai există și un `#else` pe care îl putem
arunca în amestec.

Hai să modificăm exemplul anterior:

```c numbers=8
#ifdef EXTRA_HAPPY
    printf("I'm extra happy!\n");
#else
    printf("I'm just regular\n");
#endif
```

Acum, dacă `EXTRA_HAPPY` nu e definit, se va ajunge la ramura `#else` și
se va afișa:

```text
I'm just regular
```

### 19.3.4 Else-if: `#elifdef`, `#elifndef` {#1934-else-if-elifdef-elifndef}

Funcționalitatea asta e nouă în C23!

Dar dacă vrei ceva mai complex? Poate ai nevoie de o cascadă de tip if-else
ca să-ți construiești codul cum trebuie?

Din fericire, avem directivele astea la dispoziție. Putem folosi `#elifdef`
pentru „else if defined” (altfel, dacă e definit):

```c
#ifdef MODE_1
    printf("This is mode 1\n");
#elifdef MODE_2
    printf("This is mode 2\n");
#elifdef MODE_3
    printf("This is mode 3\n");
#else
    printf("This is some other mode\n");
#endif
```

Pe de altă parte, poți folosi `#elifndef` pentru „else if not defined”
(altfel, dacă nu e definit).

### 19.3.5 Condiția generală: `#if`, `#elif` {#1935-general-conditional-if-elif}

Asta funcționează foarte asemănător cu directivele `#ifdef` și `#ifndef`, în
sensul că poți avea și un `#else`, iar totul se încheie cu `#endif`.

Singura diferență e că expresia constantă de după `#if` trebuie să fie
evaluată ca adevărată (nenulă) ca să fie compilat codul din `#if`. Deci, în
loc de dacă ceva e definit sau nu, vrem o expresie care e evaluată ca
adevărată.

```c numbers
#include <stdio.h>

#define HAPPY_FACTOR 1

int main(void)
{

#if HAPPY_FACTOR == 0
    printf("I'm not happy!\n");
#elif HAPPY_FACTOR == 1
    printf("I'm just regular\n");
#else
    printf("I'm extra happy!\n");
#endif

    printf("OK!\n");
}
```

Din nou, pentru ramurile `#if` care nu se potrivesc, compilatorul nici măcar
nu va vedea liniile alea. Pentru codul de mai sus, după ce preprocesorul
termină cu el, tot ce vede compilatorul e:

```c numbers
#include <stdio.h>

int main(void)
{

    printf("I'm just regular\n");

    printf("OK!\n");
}
```

Un truc cam hackuit la care se folosește asta e să pui rapid în comentariu
un număr mare de linii[^1].

Dacă pui un `#if 0` („if false”, dacă e fals) la începutul blocului pe care
vrei să-l pui în comentariu și un `#endif` la sfârșit, obții efectul ăsta:

```c
#if 0
    printf("All this code"); /* is effectively */
    printf("commented out"); // by the #if 0
#endif
```

Și dacă ești pe un compilator de dinainte de C23 și n-ai suport pentru
directivele `#elifdef` sau `#elifndef`? Cum putem obține același efect cu
`#if`? Adică, dacă aș vrea asta:

```c
#ifdef FOO
    x = 2;
#elifdef BAR  // POTENTIAL ERROR: Not supported before C23
    x = 3;
#endif
```

Cum aș putea s-o fac?

Se pare că există un operator de preprocesor numit `defined` pe care îl
putem folosi într-o instrucțiune `#if`.

Astea sunt echivalente:

```c
#ifdef FOO
#if defined FOO
#if defined(FOO)   // Parentheses optional
```

La fel și astea:

```c
#ifndef FOO
#if !defined FOO
#if !defined(FOO)   // Parentheses optional
```

Observă cum putem folosi operatorul logic NOT standard (`!`) pentru „nu e
definit”.

Așa că acum ne-am întors pe tărâmul lui `#if` și putem folosi `#elif` fără
grijă!

Codul ăsta stricat:

```c
#ifdef FOO
    x = 2;
#elifdef BAR  // POTENTIAL ERROR: Not supported before C23
    x = 3;
#endif
```

poate fi înlocuit cu:

```c
#if defined FOO
    x = 2;
#elif defined BAR
    x = 3;
#endif
```

### 19.3.6 Cum scapi de un macro: `#undef` {#1936-losing-a-macro-undef}

Dacă ai definit ceva, dar nu mai ai nevoie de el, îl poți „dezdefini” cu
`#undef`.

```c numbers
#include <stdio.h>

int main(void)
{
#define GOATS

#ifdef GOATS
    printf("Goats detected!\n");  // prints
#endif

#undef GOATS  // Make GOATS no longer defined

#ifdef GOATS
    printf("Goats detected, again!\n"); // doesn't print
#endif
}
```

## 19.4 Macro-uri predefinite {#194-built-in-macros}

Standardul definește o mulțime de macro-uri predefinite pe care le poți
testa și folosi la compilarea condiționată. Hai să ne uităm la ele aici.

### 19.4.1 Macro-uri obligatorii {#1941-mandatory-macros}

Astea sunt definite toate:

| Macro | Descriere |
| --- | --- |
| `__DATE__` | Data compilării – adică atunci când compilezi fișierul ăsta – în formatul `Mmm dd yyyy` |
| `__TIME__` | Ora compilării, în formatul `hh:mm:ss` |
| `__FILE__` | Un string care conține numele fișierului ăstuia |
| `__LINE__` | Numărul liniei din fișier pe care apare macro-ul |
| `__func__` | Numele funcției în care apare, ca string[^2] |
| `__STDC__` | Definit cu `1` dacă ăsta e un compilator C standard |
| `__STDC_HOSTED__` | Va fi `1` dacă compilatorul e o *implementare găzduită* (hosted implementation)[^3], altfel `0` |
| `__STDC_VERSION__` | Versiunea asta de C, o constantă `long int` de forma `yyyymmL`, de exemplu `201710L` |

Hai să le punem cap la cap.

```c numbers
#include <stdio.h>

int main(void)
{
    printf("This function: %s\n", __func__);
    printf("This file: %s\n", __FILE__);
    printf("This line: %d\n", __LINE__);
    printf("Compiled on: %s %s\n", __DATE__, __TIME__);
    printf("C Version: %ld\n", __STDC_VERSION__);
}
```

Ieșirea pe sistemul meu e:

```text
This function: main
This file: foo.c
This line: 7
Compiled on: Nov 23 2020 17:16:27
C Version: 201710
```

`__FILE__`, `__func__` și `__LINE__` sunt deosebit de utile ca să raportezi
condiții de eroare în mesaje pentru programatori. Macro-ul `assert()` din
`<assert.h>` le folosește ca să arate unde anume în cod a eșuat aserțiunea.

#### 19.4.1.1 Valorile `__STDC_VERSION__` {#19411-__stdc_version__s}

În caz că te întrebi, iată numerele de versiune pentru diferitele ediții
majore ale specificației limbajului C:

| Ediție | Versiunea ISO/IEC | `__STDC_VERSION__` |
| --- | --- | --- |
| C89 | ISO/IEC 9899:1990 | nedefinit |
| **C89** | ISO/IEC 9899:1990/Amd.1:1995 | `199409L` |
| **C99** | ISO/IEC 9899:1999 | `199901L` |
| **C11** | ISO/IEC 9899:2011/Amd.1:2012 | `201112L` |

Reține că macro-ul nu exista la început în C89.

Mai reține că planul e ca numerele de versiune să crească strict, așa că
poți oricând să verifici, să zicem, „cel puțin C99” cu:

```c
#if __STDC_VERSION__ >= 1999901L
```

### 19.4.2 Macro-uri opționale {#1942-optional-macros}

Implementarea ta s-ar putea să le definească și pe astea. Sau poate nu.

| Macro | Descriere |
| --- | --- |
| `__STDC_ISO_10646__` | Dacă e definit, `wchar_t` ține valori Unicode, altfel altceva |
| `__STDC_MB_MIGHT_NEQ_WC__` | Un `1` arată că valorile din caracterele multibyte s-ar putea să nu corespundă unu la unu cu valorile din caracterele wide |
| `__STDC_UTF_16__` | Un `1` arată că sistemul folosește codificarea UTF-16 în tipul `char16_t` |
| `__STDC_UTF_32__` | Un `1` arată că sistemul folosește codificarea UTF-32 în tipul `char32_t` |
| `__STDC_ANALYZABLE__` | Un `1` arată că codul e analizabil[^4] |
| `__STDC_IEC_559__` | `1` dacă e suportată virgula mobilă IEEE-754 (adică IEC 60559) |
| `__STDC_IEC_559_COMPLEX__` | `1` dacă e suportată virgula mobilă complexă IEC 60559 |
| `__STDC_LIB_EXT1__` | `1` dacă implementarea asta suportă o serie de funcții alternative „sigure” din biblioteca standard (au sufixul `_s` în nume) |
| `__STDC_NO_ATOMICS__` | `1` dacă implementarea asta **nu** suportă `_Atomic` sau `<stdatomic.h>` |
| `__STDC_NO_COMPLEX__` | `1` dacă implementarea asta **nu** suportă tipurile complexe sau `<complex.h>` |
| `__STDC_NO_THREADS__` | `1` dacă implementarea asta **nu** suportă `<threads.h>` |
| `__STDC_NO_VLA__` | `1` dacă implementarea asta **nu** suportă array-urile de lungime variabilă |

## 19.5 Macro-uri cu argumente {#195-macros-with-arguments}

Totuși, macro-urile pot mai mult decât o simplă înlocuire. Le poți face să
primească argumente care sunt și ele înlocuite în text.

Des apare întrebarea când să folosești macro-uri cu parametri și când
funcții. Răspunsul scurt: folosește funcții. Dar o să vezi o mulțime de
macro-uri prin cod real și în biblioteca standard. Oamenii tind să le
folosească pentru chestii scurte, matematice, și pentru funcționalități
care s-ar putea schimba de la o platformă la alta. Poți defini cuvinte cheie
diferite pentru o platformă sau alta.

### 19.5.1 Macro-uri cu un argument {#1951-macros-with-one-argument}

Hai să începem cu unul simplu, care ridică un număr la pătrat:

```c numbers
#include <stdio.h>

#define SQR(x) x * x  // Not quite right, but bear with me

int main(void)
{
    printf("%d\n", SQR(12));  // 144
}
```

Ce spune asta e „oriunde vezi `SQR` cu o valoare, înlocuiește-l cu valoarea
aia înmulțită cu ea însăși”.

Deci linia 7 va fi transformată în:

```c numbers=7
    printf("%d\n", 12 * 12);  // 144
```

pe care C o transformă liniștit în 144.

Dar am făcut o greșeală elementară în macro-ul ăsta, una pe care trebuie s-o
evităm.

Hai s-o vedem. Ce-ar fi dacă am vrea să calculăm `SQR(3 + 4)`? Păi,
$3+4=7$, deci trebuie să vrem să calculăm $7^2=49$. Asta e; `49` – răspuns
final.

Hai să-l punem în cod și să vedem că obținem… 19?

```c numbers=7
    printf("%d\n", SQR(3 + 4));  // 19!!??
```

Ce s-a întâmplat?

Dacă urmărim expandarea macro-ului, obținem

```c numbers=7
    printf("%d\n", 3 + 4 * 3 + 4);  // 19!
```

Hopa! Fiindcă înmulțirea are prioritate, facem întâi $4\times3=12$ și
obținem $3+12+4=19$. Nu asta voiam.

Deci trebuie să reparăm asta ca să fie corect.

**Asta e atât de des întâlnit încât ar trebui s-o faci automat de fiecare
dată când scrii un macro matematic cu parametri!**

Reparația e simplă: adaugă niște paranteze!

```c numbers=3
#define SQR(x) (x) * (x)   // Better... but still not quite good enough!
```

Și acum macro-ul nostru se expandează în:

```c numbers=7
    printf("%d\n", (3 + 4) * (3 + 4));  // 49! Woo hoo!
```

Dar de fapt avem încă aceeași problemă, care s-ar putea manifesta dacă avem
în apropiere un operator cu prioritate mai mare decât înmulțirea (`*`).

Așa că modul sigur și corect de a construi macro-ul e să împachetezi totul
în încă un rând de paranteze, așa:

```c numbers=3
#define SQR(x) ((x) * (x))   // Good!
```

Fă-ți doar un obicei din asta când scrii un macro matematic și n-ai cum să
greșești.

### 19.5.2 Macro-uri cu mai multe argumente {#1952-macros-with-more-than-one-argument}

Poți pune cât de multe chestii de-astea vrei:

```c
#define TRIANGLE_AREA(w, h) (0.5 * (w) * (h))
```

Hai să facem niște macro-uri care rezolvă ecuația pentru $x$ cu formula
ecuației de gradul doi. În caz că n-o ai chiar în minte, ea spune că pentru
ecuațiile de forma:

$ax^2+bx+c=0$

poți afla $x$ cu formula:

$x=\displaystyle\frac{-b\pm\sqrt{b^2-4ac}}{2a}$

Ceea ce e o nebunie. Observă și plus-minusul ($\pm$) de acolo, care arată că
de fapt sunt două soluții.

Așa că hai să facem macro-uri pentru amândouă:

```c
#define QUADP(a, b, c) ((-(b) + sqrt((b)*(b) - 4 * (a) * (c))) / (2 * (a)))
#define QUADM(a, b, c) ((-(b) - sqrt((b)*(b) - 4 * (a) * (c))) / (2 * (a)))
```

Asta ne rezolvă partea de matematică. Dar hai să mai definim unul pe care
să-l putem folosi ca argumente pentru `printf()`, ca să afișăm ambele
răspunsuri.

```c
//          macro              replacement
//      |-----------| |----------------------------|
#define QUAD(a, b, c) QUADP(a, b, c), QUADM(a, b, c)
```

Asta sunt doar două valori separate de o virgulă – și o putem folosi ca un
fel de argument „combinat” pentru `printf()`, așa:

```c
printf("x = %f or x = %f\n", QUAD(2, 10, 5));
```

Hai să punem totul cap la cap într-un program:

```c numbers
#include <stdio.h>
#include <math.h>  // For sqrt()

#define QUADP(a, b, c) ((-(b) + sqrt((b)*(b) - 4 * (a) * (c))) / (2 * (a)))
#define QUADM(a, b, c) ((-(b) - sqrt((b)*(b) - 4 * (a) * (c))) / (2 * (a)))
#define QUAD(a, b, c) QUADP(a, b, c), QUADM(a, b, c)

int main(void)
{
    printf("2*x^2 + 10*x + 5 = 0\n");
    printf("x = %f or x = %f\n", QUAD(2, 10, 5));
}
```

Iar asta ne dă ieșirea:

```text
2*x^2 + 10*x + 5 = 0
x = -0.563508 or x = -4.436492
```

Dacă înlocuim cu oricare dintre valorile astea obținem aproximativ zero (un
pic pe alături, fiindcă numerele nu sunt exacte):

$2\times-0.563508^2+10\times-0.563508+5\approx0.000003$

### 19.5.3 Macro-uri cu număr variabil de argumente {#1953-macros-with-variable-arguments}

Există și un mod de a da unui macro un număr variabil de argumente, folosind
puncte de suspensie (`...`) după argumentele cunoscute, cu nume. Când
macro-ul e expandat, toate argumentele în plus vor fi într-o listă separată
prin virgule în macro-ul `__VA_ARGS__` și pot fi înlocuite de acolo:

```c numbers
#include <stdio.h>

// Combine the first two arguments to a single number,
// then have a commalist of the rest of them:

#define X(a, b, ...) (10*(a) + 20*(b)), __VA_ARGS__

int main(void)
{
    printf("%d %f %s %d\n", X(5, 4, 3.14, "Hi!", 12));
}
```

Înlocuirea care are loc pe linia 10 ar fi:

```c numbers=10
    printf("%d %f %s %d\n", (10*(5) + 20*(4)), 3.14, "Hi!", 12);
```

cu ieșirea:

```text
130 3.140000 Hi! 12
```

Poți și să transformi `__VA_ARGS__` în string („stringify”) punând un `#`
în fața lui:

```c
#define X(...) #__VA_ARGS__

printf("%s\n", X(1,2,3));  // Prints "1, 2, 3"
```

### 19.5.4 Transformarea în string (stringification) {#1954-stringification}

Cum am zis deja, chiar mai sus, poți transforma orice argument într-un
string punând un `#` în fața lui în textul de înlocuire.

De exemplu, am putea afișa orice ca string cu macro-ul ăsta și `printf()`:

```c
#define STR(x) #x

printf("%s\n", STR(3.14159));
```

În cazul ăsta, înlocuirea duce la:

```c
printf("%s\n", "3.14159");
```

Hai să vedem dacă putem folosi asta cu mai mult efect, așa încât să putem da
unui macro numele oricărei variabile `int` și să-i afișeze numele și
valoarea.

```c numbers
#include <stdio.h>

#define PRINT_INT_VAL(x) printf("%s = %d\n", #x, x)

int main(void)
{
    int a = 5;

    PRINT_INT_VAL(a);  // prints "a = 5"
}
```

Pe linia 9, obținem următoarea înlocuire de macro:

```c numbers=9
    printf("%s = %d\n", "a", a);
```

### 19.5.5 Concatenarea {#1955-concatenation}

Putem și să concatenăm două argumente cu `##`. Ce distracție!

```c
#define CAT(a, b) a ## b

printf("%f\n", CAT(3.14, 1592));   // 3.141592
```

## 19.6 Macro-uri pe mai multe linii {#196-multiline-macros}

Poți continua un macro pe mai multe linii dacă scapi (escape) sfârșitul de
linie cu un backslash (`\`).

Hai să scriem un macro pe mai multe linii care afișează numerele de la `0`
până la produsul celor două argumente primite.

```c numbers
#include <stdio.h>

#define PRINT_NUMS_TO_PRODUCT(a, b) do { \
    int product = (a) * (b); \
    for (int i = 0; i < product; i++) { \
        printf("%d\n", i); \
    } \
} while(0)

int main(void)
{
    PRINT_NUMS_TO_PRODUCT(2, 4);  // Outputs numbers from 0 to 7
}
```

Câteva lucruri de observat aici:

- Backslash-uri la sfârșitul fiecărei linii, mai puțin ultima, ca să arate
  că macro-ul continuă.
- Totul e împachetat într-o buclă `do`-`while(0)` cu acolade (squirrley
  braces).

Al doilea punct poate părea un pic ciudat, dar totul ține de a „înghiți”
`;`-ul pe care programatorul îl pune după macro.

La început am crezut că ar fi de ajuns să folosesc doar acolade, dar există
un caz în care asta eșuează, dacă programatorul pune punct și virgulă după
macro. Iată cazul ăla:

```c numbers
#include <stdio.h>

#define FOO(x) { (x)++; }

int main(void)
{
    int i = 0;

    if (i == 0)
        FOO(i);
    else
        printf(":-(\n");

    printf("%d\n", i);
}
```

Pare destul de simplu, dar nu se compilează fără o eroare de sintaxă:

```text
foo.c:11:5: error: ‘else’ without a previous ‘if’  
```

Vezi problema?

Hai să ne uităm la expandare:

```c

    if (i == 0) {
        (i)++;
    };             // <-- Trouble with a capital-T!

    else
        printf(":-(\n");
```

`;`-ul încheie instrucțiunea `if`, așa că `else`-ul rămâne să plutească pe
acolo, ilegal[^5].

Așa că împachetează macro-ul ăla pe mai multe linii într-un
`do`-`while(0)`.

## 19.7 Exemplu: un macro de assert {#197-example-an-assert-macro}

Să adaugi assert-uri în cod e un mod bun de a prinde situații despre care
crezi că n-ar trebui să se întâmple. C oferă funcționalitatea `assert()`.
Ea verifică o condiție și, dacă e falsă, programul crapă și îți spune
fișierul și numărul liniei pe care a eșuat aserțiunea.

Dar asta lasă de dorit.

1.  În primul rând, nu poți specifica un mesaj în plus la assert.
2.  În al doilea rând, nu există un întrerupător simplu care să pornească
    sau să oprească toate assert-urile.

Pe primul îl putem rezolva cu macro-uri.

Practic, când am codul ăsta:

```c
ASSERT(x < 20, "x must be under 20");
```

vreau să se întâmple ceva de genul ăsta (presupunând că `ASSERT()` e pe
linia 220 din `foo.c`):

```c
if (!(x < 20)) {
    fprintf(stderr, "foo.c:220: assertion x < 20 failed: ");
    fprintf(stderr, "x must be under 20\n");
    exit(1);
}
```

Putem lua numele fișierului din macro-ul `__FILE__`, iar numărul liniei din
`__LINE__`. Mesajul e deja un string, dar `x < 20` nu e, așa că va trebui
să-l transformăm în string cu `#`. Putem face un macro pe mai multe linii
folosind backslash-uri la sfârșitul liniilor.

```c
#define ASSERT(c, m) \
do { \
    if (!(c)) { \
        fprintf(stderr, __FILE__ ":%d: assertion %s failed: %s\n", \
                        __LINE__, #c, m); \
        exit(1); \
    } \
} while(0)
```

(Arată un pic ciudat cu `__FILE__` pus în față așa, dar amintește-ți că e
un literal string, iar literalii string puși unul lângă altul sunt
concatenați ca prin magie. `__LINE__`, pe de altă parte, e doar un `int`.)

Și merge! Dacă rulez asta:

```c
int x = 30;

ASSERT(x < 20, "x must be under 20");
```

obțin ieșirea asta:

```text
foo.c:23: assertion x < 20 failed: x must be under 20
```

Foarte frumos!

Singurul lucru care a mai rămas e un mod de a-l porni și opri, iar asta am
putea s-o facem cu compilarea condiționată.

Iată exemplul complet:

```c numbers
#include <stdio.h>
#include <stdlib.h>

#define ASSERT_ENABLED 1

#if ASSERT_ENABLED
#define ASSERT(c, m) \
do { \
    if (!(c)) { \
        fprintf(stderr, __FILE__ ":%d: assertion %s failed: %s\n", \
                        __LINE__, #c, m); \
        exit(1); \
    } \
} while(0)
#else
#define ASSERT(c, m)  // Empty macro if not enabled
#endif

int main(void)
{
    int x = 30;

    ASSERT(x < 20, "x must be under 20");
}
```

Ieșirea lui e:

```text
foo.c:23: assertion x < 20 failed: x must be under 20
```

## 19.8 Directiva `#error` {#198-the-error-directive}

Directiva asta face compilatorul să se oprească cu eroare imediat ce o vede.

De obicei se folosește într-o condiție, ca să împiedice compilarea dacă nu
sunt îndeplinite anumite cerințe:

```c
#ifndef __STDC_IEC_559__
    #error I really need IEEE-754 floating point to compile. Sorry!
#endif
```

Unele compilatoare au o directivă nestandard complementară, `#warning`,
care afișează un avertisment, dar nu oprește compilarea, însă ea nu e în
specificația C11.

## 19.9 Directiva `#embed` {#199-the-embed-directive}

Nou în C23!

Și deocamdată încă nu merge cu niciunul dintre compilatoarele mele, așa că
ia secțiunea asta cu un grăunte de sare!

Ideea e că poți include bytes dintr-un fișier sub formă de constante întregi,
ca și cum i-ai fi scris de mână.

De exemplu, dacă ai un fișier binar numit `foo.bin` care conține patru bytes
cu valorile zecimale 11, 22, 33 și 44 și faci asta:

```c
int a[] = {
#embed "foo.bin"
};
```

Va fi exact ca și cum ai fi scris asta:

```c
int a[] = {11,22,33,44};
```

E un mod foarte puternic de a inițializa un array cu date binare fără să
trebuiască să le convertești întâi pe toate în cod – preprocesorul face asta
pentru tine!

Un caz de utilizare mai tipic ar putea fi un fișier care conține o imagine
mică de afișat, pe care nu vrei s-o încarci la rulare.

Iată încă un exemplu:

```c
int a[] = {
#embed <foo.bin>
};
```

Dacă folosești paranteze unghiulare, preprocesorul caută fișierul într-o
serie de locuri definite de implementare, exact cum ar face `#include`. Dacă
folosești ghilimele duble și resursa nu e găsită, compilatorul o va încerca
ca și cum ai fi folosit paranteze unghiulare, într-o ultimă încercare
disperată de a găsi fișierul.

`#embed` funcționează ca `#include`, în sensul că practic lipește valorile
înainte să le vadă compilatorul. Asta înseamnă că îl poți folosi în tot
felul de locuri:

```text
return
#embed "somevalue.dat"
;
```

sau

```text
int x =
#embed "xvalue.dat"
;
```

Acum – sunt astea mereu bytes? Adică vor avea valori de la 0 la 255,
inclusiv? Răspunsul e categoric, în mod implicit, „da”, mai puțin atunci
când e „nu”.

Tehnic vorbind, elementele vor avea o lățime de `CHAR_BIT` biți. Iar asta e
foarte probabil 8 pe sistemul tău, deci vei obține intervalul 0-255 în
valori. (Vor fi întotdeauna nenegative.)

În plus, e posibil ca o implementare să permită ca asta să fie schimbat
într-un fel, de exemplu din linia de comandă sau cu parametri.

Dimensiunea fișierului în biți trebuie să fie un multiplu al dimensiunii
unui element. Adică, dacă fiecare element are 8 biți, dimensiunea fișierului
(în biți) trebuie să fie multiplu de 8. În folosirea de zi cu zi, ăsta e un
mod încâlcit de a spune că fiecare fișier trebuie să aibă un număr întreg de
bytes… ceea ce, desigur, are. Sincer, nici nu știu de ce m-am mai obosit cu
paragraful ăsta. Citește specificația dacă ești chiar atât de curios.

### 19.9.1 Parametrii lui `#embed` {#1991-embed-parameters}

Există tot felul de parametri pe care îi poți specifica pentru directiva
`#embed`. Iată un exemplu cu parametrul `limit()`, încă neprezentat:

```c
int a[] = {
#embed "/dev/random" limit(5)
};
```

Dar dacă ai deja `limit` definit în altă parte? Din fericire, poți pune
`__` în jurul cuvântului cheie și va funcționa la fel:

```c
int a[] = {
#embed "/dev/random" __limit__(5)
};
```

Acum… ce-i cu chestia asta, `limit`?

### 19.9.2 Parametrul `limit()` {#1992-the-limit-parameter}

Cu parametrul ăsta poți specifica o limită pentru numărul de elemente de
încorporat.

E o valoare maximă, nu o valoare absolută. Dacă fișierul încorporat e mai
scurt decât limita specificată, vor fi importați doar atâția bytes câți are.

Exemplul cu `/dev/random` de mai sus arată de ce există asta – în Unix, ăla
e un *fișier de dispozitiv de tip caracter* (character device file) care
întoarce un stream infinit de numere destul de aleatoare.

Să încorporezi un număr infinit de bytes e greu pentru RAM-ul tău, așa că
parametrul `limit` îți dă un mod de a te opri după un anumit număr.

În fine, ai voie să folosești macro-uri `#define` în `limit`, în caz că te
întrebai.

### 19.9.3 Parametrul `if_empty` {#1993-the-if_empty-parameter}

Parametrul ăsta definește care ar trebui să fie rezultatul încorporării dacă
fișierul există, dar nu conține date. Să zicem că fișierul `foo.dat` conține
un singur byte cu valoarea 123. Dacă facem asta:

```c
int x = 
#embed "foo.dat" if_empty(999)
;
```

vom obține:

```c
int x = 123;   // When foo.dat contains a 123 byte
```

Dar dacă fișierul `foo.dat` are zero bytes (adică nu conține date și e gol)?
Dacă e așa, s-ar expanda în:

```c
int x = 999;   // When foo.dat is empty
```

De remarcat că, dacă `limit` e setat la `0`, atunci `if_empty` va fi
înlocuit întotdeauna. Adică o limită zero înseamnă practic că fișierul e
gol.

Asta va produce întotdeauna `x = 999`, indiferent ce e în `foo.dat`:

```c
int x = 
#embed "foo.dat" limit(0) if_empty(999)
;
```

### 19.9.4 Parametrii `prefix()` și `suffix()` {#1994-the-prefix-and-suffix-parameters}

Ăsta e un mod de a pune niște date în fața celor încorporate.

Reține că ăștia afectează doar datele care nu sunt goale! Dacă fișierul e
gol, nici `prefix`, nici `suffix` n-au niciun efect.

Iată un exemplu în care încorporăm trei numere aleatoare, dar le punem în
față `11,` și după ele `,99`:

```c
int x[] = {
#embed "/dev/urandom" limit(3) prefix(11,) suffix(,99)
};
```

Exemplu de rezultat:

```c
int x[] = {11,135,116,220,99};
```

Nu e obligatoriu să folosești și `prefix`, și `suffix`. Poți să le folosești
pe amândouă, pe unul, pe celălalt sau pe niciunul.

Putem folosi cu mult efect faptul că ăștia se aplică doar fișierelor care nu
sunt goale, cum se vede în exemplul următor, furat fără rușine din
specificație.

Să zicem că avem un fișier `foo.dat` cu niște date în el. Și vrem să-l
folosim ca să inițializăm un array, iar apoi vrem la sfârșitul array-ului un
sufix care să fie un element zero.

Nicio problemă, nu?

```c
int x[] = {
#embed "foo.dat" suffix(,0)
};
```

Dacă `foo.dat` conține 11, 22 și 33, am obține:

```c
int x[] = {11,22,33,0};
```

Dar stai! Ce se întâmplă dacă `foo.dat` e gol? Atunci obținem:

```c
int x[] = {};
```

și asta nu e bine.

Dar putem repara așa:

```c
int x[] = {
#embed "foo.dat" suffix(,)
    0
};
```

Fiindcă parametrul `suffix` e omis dacă fișierul e gol, asta s-ar
transforma doar în:

```c
int x[] = {0};
```

ceea ce e în regulă.

### 19.9.5 Identificatorul `__has_embed()` {#1995-the-__has_embed-identifier}

Ăsta e un mod foarte bun de a testa dacă un anumit fișier e disponibil
pentru încorporare și, de asemenea, dacă e gol sau nu.

Îl folosești cu directiva `#if`.

Iată o bucată de cod care ia 5 numere aleatoare de la dispozitivul de tip
caracter care generează numere aleatoare. Dacă ăla nu există, încearcă să
le ia dintr-un fișier `myrandoms.dat`. Dacă nici ăla nu există, folosește
niște valori scrise direct în cod:

```c
    int random_nums[] = {
#if __has_embed("/dev/urandom")
    #embed "/dev/urandom" limit(5)
#elif __has_embed("myrandoms.dat")
    #embed "myrandoms.dat" limit(5)
#else
    140,178,92,167,120
#endif
    };
```

Tehnic vorbind, identificatorul `__has_embed()` se rezolvă la una dintre
trei valori:

| Rezultatul lui `__has_embed()` | Descriere |
| --- | --- |
| `__STDC_EMBED_NOT_FOUND__` | Dacă fișierul nu e găsit. |
| `__STDC_EMBED_FOUND__` | Dacă fișierul e găsit și nu e gol. |
| `__STDC_EMBED_EMPTY__` | Dacă fișierul e găsit și e gol. |

Am motive serioase să cred că `__STDC_EMBED_NOT_FOUND__` e `0` și că
celelalte nu sunt zero (fiindcă așa reiese din propunere și e logic), dar
nu reușesc să găsesc asta în versiunea asta a draftului specificației.

TODO

### 19.9.6 Alți parametri {#1996-other-parameters}

O implementare de compilator poate defini câți alți parametri de embed
vrea – caută parametrii ăștia nestandard în documentația compilatorului tău.

De exemplu:

```c
#embed "foo.bin" limit(12) frotz(lamp)
```

Ăștia ar putea avea de obicei un prefix, ca să ajute la separarea pe spații
de nume (namespacing):

```c
#embed "foo.bin" limit(12) fmc::frotz(lamp)
```

Ar putea fi înțelept să încerci să detectezi dacă sunt disponibili înainte
să-i folosești și, din fericire, putem folosi `__has_embed` ca să ne ajute
aici.

În mod normal, `__has_embed()` ne spune doar dacă fișierul e acolo sau nu.
Dar – și aici vine partea distractivă – va întoarce fals și dacă vreunul
dintre parametrii suplimentari nu e suportat!

Așa că, dacă îi dăm un fișier despre care *știm* că există, plus un
parametru a cărui existență vrem s-o testăm, practic ne va spune dacă
parametrul ăla e suportat.

Totuși, ce fișier există *întotdeauna*? Se pare că putem folosi macro-ul
`__FILE__`, care se expandează în numele fișierului sursă care îl
folosește! Fișierul ăla *trebuie* să existe, altfel ceva e serios în
neregulă la capitolul oul sau găina.

Hai să testăm parametrul ăla, `frotz`, ca să vedem dacă-l putem folosi:

```c
#if __has_embed(__FILE__ fmc::frotz(lamp))
    puts("fmc::frotz(lamp) is supported!");
#else
    puts("fmc::frotz(lamp) is NOT supported!");
#endif
```

### 19.9.7 Cum încorporezi valori pe mai mulți bytes {#1997-embedding-multi-byte-values}

Dar dacă vrem să avem acolo niște `int`-uri în loc de bytes individuali? Ce
facem cu valorile pe mai mulți bytes din fișierul încorporat?

Asta nu e ceva suportat de standardul C23, dar s-ar putea să apară în viitor
extensii de implementare definite pentru asta.

## 19.10 Directiva `#pragma` {#1910-the-pragma-directive}

Asta e o directivă tare ciudată, prescurtare de la „pragmatic”. O poți folosi
ca să faci… ei bine, orice îți permite compilatorul tău să faci cu ea.

Practic, singura dată când o vei adăuga în cod e când îți spune vreo
documentație s-o faci.

### 19.10.1 Pragma-uri nestandard {#19101-non-standard-pragmas}

Iată un exemplu nestandard de folosire a lui `#pragma` ca să faci
compilatorul să execute o buclă `for` în paralel, cu mai multe thread-uri
(dacă compilatorul suportă extensia [OpenMP](https://www.openmp.org/)[^6]):

```c
#pragma omp parallel for
for (int i = 0; i < 10; i++) { ... }
```

Există tot felul de directive `#pragma` documentate în toate cele patru
colțuri ale lumii.

Toate `#pragma`-urile nerecunoscute sunt ignorate de compilator.

### 19.10.2 Pragma-uri standard {#19102-standard-pragmas}

Mai există și câteva standard, care încep cu `STDC` și au aceeași formă:

```c
#pragma STDC pragma_name on-off
```

Partea `on-off` poate fi `ON`, `OFF` sau `DEFAULT`.

Iar `pragma_name` poate fi unul dintre acestea:

| Numele pragmei | Descriere |
| --- | --- |
| `FP_CONTRACT` | Permite ca expresiile în virgulă mobilă să fie contractate într-o singură operație, ca să se evite erorile de rotunjire care ar putea apărea din mai multe operații. |
| `FENV_ACCESS` | Setează la `ON` dacă vrei să accesezi flag-urile de stare pentru virgula mobilă. Dacă e `OFF`, compilatorul ar putea face optimizări care fac valorile din flag-uri inconsistente sau invalide. |
| `CX_LIMITED_RANGE` | Setează la `ON` ca să-i permiți compilatorului să sară peste verificările de overflow când face aritmetică cu numere complexe. Implicit e `OFF`. |

De exemplu:

```c
#pragma STDC FP_CONTRACT OFF
#pragma STDC CX_LIMITED_RANGE ON
```

Cât despre `CX_LIMITED_RANGE`, specificația subliniază:

> Scopul pragmei este de a permite implementării să folosească
> formulele:
>
> $(x+iy)\times(u+iv) = (xu-yv)+i(yu+xv)$
>
> $(x+iy)/(u+iv) = [(xu+yv)+i(yu-xv)]/(u^2+v^2)$
>
> $|x+iy|=\sqrt{x^2+y^2}$
>
> acolo unde programatorul poate stabili că sunt sigure.

### 19.10.3 Operatorul `_Pragma` {#19103-_pragma-operator}

Ăsta e un alt mod de a declara o pragma, pe care l-ai putea folosi într-un
macro.

Astea sunt echivalente:

```c
#pragma "Unnecessary" quotes
_Pragma("\"Unnecessary\" quotes")
```

Se poate folosi într-un macro, dacă e nevoie:

```c
#define PRAGMA(x) _Pragma(#x)
```

## 19.11 Directiva `#line` {#1911-the-line-directive}

Asta îți permite să suprascrii valorile pentru `__LINE__` și `__FILE__`.
Dacă vrei.

Eu n-am vrut niciodată să fac asta, dar în K&R2 ei scriu:

> În folosul altor preprocesoare care generează programe C \[…\]

Deci poate de-asta.

Ca să suprascrii numărul liniei la, să zicem, 300:

```c
#line 300
```

iar `__LINE__` va continua să numere de acolo în sus.

Ca să suprascrii numărul liniei și numele fișierului:

```c
#line 300 "newfilename"
```

## 19.12 Directiva nulă {#1912-the-null-directive}

Un `#` singur pe o linie e ignorat de preprocesor. Acum, ca să fiu complet
sincer, nu știu la ce folosește asta.

Am văzut exemple ca ăsta:

```c
#ifdef FOO
    #
#else
    printf("Something");
#endif
```

care sunt doar cosmetice; linia cu `#`-ul singuratic poate fi ștearsă fără
niciun efect rău.

Sau poate pentru consecvență cosmetică, așa:

```c
#
#ifdef FOO
    x = 2;
#endif
#
#if BAR == 17
    x = 12;
#endif
#
```

Dar, dacă e să vorbim de cosmetică, asta e pur și simplu urât.

O altă postare menționează eliminarea comentariilor – că în GCC un comentariu
pus după un `#` nu va fi văzut de compilator. Nu mă îndoiesc, dar
specificația nu pare să spună că ăsta e un comportament standard.

Căutările mele după o justificare nu prea dau roade. Așa că o să zic doar
că asta e o ciudățenie C de modă veche, din aia bună.

[^1]: Nu poți întotdeauna să împachetezi pur și simplu codul în comentarii
    `/*` `*/`, pentru că astea nu se pot imbrica.

[^2]: Ăsta nu e chiar un macro – tehnic e un identificator. Dar e singurul identificator predefinit și seamănă foarte mult cu un macro, așa că îl includ aici. Ca un rebel.

[^3]: O implementare găzduită înseamnă, practic, că rulezi C-ul standard complet, probabil pe un sistem de operare de vreun fel. Ceea ce probabil și faci. Dacă rulezi direct pe hardware (bare metal) într-un sistem embedded de vreun fel, probabil ești pe o *implementare de sine stătătoare* (standalone implementation).

[^4]: OK, știu că a fost un răspuns de complezență. Practic, există o extensie opțională pe care compilatoarele o pot implementa, prin care se angajează să limiteze anumite tipuri de comportament nedefinit, ca să fie codul C mai ușor de analizat static. E puțin probabil să ai nevoie de asta.

[^5]: *Breakin’ the law… breakin’ the
    law…* (Încalc legea… încalc legea…)

[^6]: <https://www.openmp.org/>
