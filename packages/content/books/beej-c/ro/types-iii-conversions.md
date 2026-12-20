# 15 Tipuri III: conversii {#15-types-iii-conversions}

În capitolul ăsta vrem să vorbim pe larg despre conversia dintr-un tip în
altul. C are o mulțime de moduri de a face asta, iar unele s-ar putea să
fie un pic diferite de ce ești obișnuit în alte limbaje.

Înainte să vorbim despre cum facem să aibă loc conversiile, hai să vorbim
despre cum funcționează atunci când *chiar* au loc.

## 15.1 Conversii cu string-uri {#151-string-conversions}

Spre deosebire de multe limbaje, C nu face conversiile din string în număr
(și invers) chiar la fel de lin cum face conversiile numerice.

Pentru ele va trebui să apelăm funcții care să facă treaba murdară.

### 15.1.1 Din valoare numerică în string {#1511-numeric-value-to-string}

Când vrem să convertim un număr într-un string, putem folosi fie
`sprintf()` (pronunțat *SPRINT-f*), fie `snprintf()`
(*s-n-print-f*)[^1]

Practic funcționează ca `printf()`, doar că scriu rezultatul într-un
string, iar tu poți afișa string-ul acela mai târziu sau ce vrei tu cu el.

De exemplu, transformăm o parte din valoarea lui π într-un string:

```c numbers
#include <stdio.h>

int main(void)
{
    char s[10];
    float f = 3.14159;

    // Convert "f" to string, storing in "s", writing at most 10 characters
    // including the NUL terminator

    snprintf(s, 10, "%f", f);

    printf("String value: %s\n", s);  // String value: 3.141590
}
```

Deci poți folosi `%d` sau `%u` pentru întregi, cum ești obișnuit.

### 15.1.2 Din string în valoare numerică {#1512-string-to-numeric-value}

În C există câteva familii de funcții care fac asta. Le vom numi familia
`atoi` (pronunțat *a-to-i*) și familia `strtol` (*stir-to-long*).

Pentru o conversie simplă dintr-un string într-un număr, încearcă funcțiile
`atoi` din `<stdlib.h>`. Se descurcă prost cu erorile (inclusiv comportament
nedefinit dacă le dai un string greșit), așa că folosește-le cu grijă.

| Funcție | Descriere |
| :--- | :--- |
| `atoi` | String în `int` |
| `atof` | String în `float` |
| `atol` | String în `long int` |
| `atoll` | String în `long long int` |

Deși specificația nu recunoaște asta, `a` de la începutul numelui funcției
vine de la [ASCII](https://en.wikipedia.org/wiki/ASCII)[^2], deci de fapt
`atoi()` înseamnă „ASCII-to-integer” (din ASCII în întreg), dar să spui
asta azi e cam ASCII-centric.

Iată un exemplu care convertește un string într-un `float`:

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *pi = "3.14159";
    float f;

    f = atof(pi);

    printf("%f\n", f);
}
```

Dar, cum spuneam, obținem comportament nedefinit din chestii ciudate ca
asta:

```c
int x = atoi("what");  // "What" ain't no number I ever heard of
```

(Când rulez asta, primesc înapoi `0`, dar chiar n-ar trebui să te bazezi
pe asta în niciun fel. Ai putea primi ceva complet diferit.)

Pentru o tratare mai bună a erorilor, hai să ne uităm la toate funcțiile
alea `strtol`, tot din `<stdlib.h>`. Și nu doar atât: ele convertesc și în
mai multe tipuri, și din mai multe baze!

| Funcție | Descriere |
| :--- | :--- |
| `strtol` | String în `long int` |
| `strtoll` | String în `long long int` |
| `strtoul` | String în `unsigned long int` |
| `strtoull` | String în `unsigned long long int` |
| `strtof` | String în `float` |
| `strtod` | String în `double` |
| `strtold` | String în `long double` |

Toate funcțiile astea se folosesc după un tipar asemănător și sunt, pentru
mulți oameni, prima întâlnire cu pointerii către pointeri! Dar nu-ți face
griji – e mai ușor decât pare.

Hai să facem un exemplu în care convertim un string într-un
`unsigned long`, ignorând informațiile despre erori (adică informațiile despre
caracterele greșite din string-ul de intrare):

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *s = "3490";

    // Convert string s, a number in base 10, to an unsigned long int.
    // NULL means we don't care to learn about any error information.

    unsigned long int x = strtoul(s, NULL, 10);

    printf("%lu\n", x);  // 3490
}
```

Observă câteva lucruri aici. Deși nu ne-am învrednicit să prindem vreo
informație despre caracterele greșite din string, `strtoul()` nu ne va da
comportament nedefinit; va returna pur și simplu `0`.

În plus, am specificat că e un număr zecimal (în baza 10).

Înseamnă asta că putem converti numere în alte baze? Sigur! Hai să facem
binar!

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *s = "101010";  // What's the meaning of this number?

    // Convert string s, a number in base 2, to an unsigned long int.

    unsigned long int x = strtoul(s, NULL, 2);

    printf("%lu\n", x);  // 42
}
```

Bun, toate astea sunt distractive, dar ce caută `NULL`-ul ăla acolo? La ce
folosește?

Ne ajută să aflăm dacă a apărut o eroare la procesarea string-ului. E un
pointer către un pointer către un `char`, ceea ce sună înfricoșător, dar nu mai
e odată ce-ți intră în cap.

Hai să facem un exemplu în care dăm intenționat un număr greșit și vom
vedea cum ne spune `strtol()` unde e prima cifră invalidă.

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *s = "34x90";  // "x" is not a valid digit in base 10!
    char *badchar;

    // Convert string s, a number in base 10, to an unsigned long int.

    unsigned long int x = strtoul(s, &badchar, 10);

    // It tries to convert as much as possible, so gets this far:

    printf("%lu\n", x);  // 34

    // But we can see the offending bad character because badchar
    // points to it!

    printf("Invalid character: %c\n", *badchar);  // "x"
}
```

Deci aici `strtoul()` modifică locul spre care arată `badchar`, ca să ne
arate unde au mers lucrurile prost[^3].

Dar dacă nu merge nimic prost? În cazul ăsta, `badchar` va arăta spre
terminatorul `NUL` de la sfârșitul string-ului. Deci putem testa asta:

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *s = "3490";  // "x" is not a valid digit in base 10!
    char *badchar;

    // Convert string s, a number in base 10, to an unsigned long int.

    unsigned long int x = strtoul(s, &badchar, 10);

    // Check if things went well

    if (*badchar == '\0') {
        printf("Success! %lu\n", x);
    } else  {
        printf("Partial conversion: %lu\n", x);
        printf("Invalid character: %c\n", *badchar);
    }
}
```

Deci asta e. Funcțiile de tip `atoi()` sunt bune la nevoie, în situații
controlate, dar funcțiile de tip `strtol()` îți dau mult mai mult control
asupra tratării erorilor și asupra bazei datelor de intrare.

## 15.2 Conversii cu `char` {#152-char-conversions}

Ce se întâmplă dacă ai un singur caracter cu o cifră în el, cum e `'5'`…
E la fel cu valoarea `5`?

Hai să încercăm și să vedem.

```c
printf("%d %d\n", 5, '5');
```

Pe sistemul meu cu UTF-8, asta afișează:

```text
5 53
```

Deci… nu. Și 53? Ce e asta? E codul (code point) UTF-8 (și ASCII) pentru
simbolul caracterului `'5'`[^4]

Deci cum convertim caracterul `'5'` (care se pare că are valoarea 53) în
valoarea `5`?

Cu un singur truc ingenios, așa!

Standardul C garantează că următoarele caractere vor avea coduri care sunt
consecutive și în ordinea asta:

```text
0  1  2  3  4  5  6  7  8  9
```

Gândește-te o secundă – cum putem folosi asta? Urmează spoilere…

Hai să ne uităm la caractere și la codurile lor în UTF-8:

```text
0  1  2  3  4  5  6  7  8  9
48 49 50 51 52 53 54 55 56 57
```

Vezi acolo că `'5'` e `53`, exact cum obțineam noi. Iar `'0'` e `48`.

Deci putem scădea `'0'` din orice caracter cifră ca să-i obținem valoarea
numerică:

```c
char c = '6';

int x = c;  // x has value 54, the code point for '6'

int y = c - '0'; // y has value 6, just like we want
```

Și putem converti și în sens invers, adunând pur și simplu valoarea.

```c
int x = 6;

char c = x + '0';  // c has value 54

printf("%d\n", c);  // prints 54
printf("%c\n", c);  // prints 6 with %c
```

Poate crezi că e un mod ciudat de a face conversia asta și, după
standardele de azi, chiar e. Dar pe vremuri, când calculatoarele erau
făcute literalmente din lemn, așa se făcea conversia asta. Și nu era
stricat, așa că C nu l-a reparat niciodată.

## 15.3 Conversii numerice {#153-numeric-conversions}

### 15.3.1 Boolean {#1531-boolean}

Dacă convertești un zero în `bool`, rezultatul e `0`. Altfel e `1`.

### 15.3.2 Conversii din întreg în întreg {#1532-integer-to-integer-conversions}

Dacă un tip întreg e convertit într-unul fără semn și nu încape în el,
rezultatul fără semn se dă peste cap, ca un kilometraj, până când încape
în tipul fără semn[^5].

Dacă un tip întreg e convertit într-un număr cu semn și nu încape,
rezultatul e definit de implementare! Se va întâmpla ceva documentat, dar
va trebui să cauți ce anume[^6]

### 15.3.3 Conversii între întregi și virgulă mobilă {#1533-integer-and-floating-point-conversions}

Dacă un tip în virgulă mobilă e convertit într-un tip întreg, partea
fracționară e aruncată fără milă (with prejudice)[^7].

Dar – și aici e capcana – dacă numărul e prea mare ca să încapă în întreg,
obții comportament nedefinit. Așa că nu face asta.

Când treci de la întreg sau virgulă mobilă la virgulă mobilă, C face tot
ce poate ca să găsească cel mai apropiat număr în virgulă mobilă de
întregul respectiv.

Totuși, încă o dată, dacă valoarea originală nu poate fi reprezentată, e
comportament nedefinit.

## 15.4 Conversii implicite {#154-implicit-conversions}

Sunt conversiile pe care compilatorul le face automat pentru tine când
amesteci tipuri.

### 15.4.1 Promovările întregilor {#1541-the-integer-promotions}

În mai multe locuri, dacă un `int` poate fi folosit ca să reprezinte o
valoare de tip `char` sau `short` (cu semn sau fără semn), valoarea aceea e
*promovată* la `int`. Dacă nu încape într-un `int`, e promovată la
`unsigned int`.

Așa putem face ceva de genul ăsta:

```c
char x = 10, y = 20;
int i = x + y;
```

În cazul ăsta, `x` și `y` sunt promovate la `int` de C înainte să aibă loc
calculul.

Promovările întregilor au loc în timpul Conversiilor Aritmetice Uzuale
(The Usual Arithmetic Conversions), la funcțiile variadice[^8], la
operatorii unari `+` și `-` sau când dai valori unor funcții fără
prototip[^9].

### 15.4.2 Conversiile aritmetice uzuale {#1542-the-usual-arithmetic-conversions}

Sunt conversiile automate pe care le face C în jurul operațiilor numerice
pe care i le ceri. (Apropo, chiar așa se numesc, în C11 §6.3.1.8.) Observă
că în secțiunea asta vorbim doar despre tipurile numerice – string-urile
vin mai târziu.

Conversiile astea răspund la întrebări despre ce se întâmplă când amesteci
tipuri, cum e aici:

```c
int x = 3 + 1.2;   // Mixing int and double
                   // 4.2 is converted to int
                   // 4 is stored in x

float y = 12 * 2;  // Mixing float and int
                   // 24 is converted to float
                   // 24.0 is stored in y
```

Devin `int`-uri? Devin `float`-uri? Cum funcționează?

Iată pașii, reformulați ca să fie ușor de digerat.

1.  Dacă un lucru din expresie are un tip în virgulă mobilă, convertește
    celelalte lucruri în tipul acela în virgulă mobilă.

2.  Altfel, dacă ambele tipuri sunt tipuri întregi, aplică promovările
    întregilor pe fiecare, apoi fă tipurile operanzilor atât de mari cât
    trebuie ca să țină cea mai mare valoare comună. Uneori asta înseamnă
    să schimbi un tip cu semn într-unul fără semn.

Dacă vrei să știi detaliile murdare, aruncă o privire la C11 §6.3.1.8. Dar
probabil că nu vrei.

Ține minte, în general, că tipurile int devin tipuri float dacă există pe
undeva un tip în virgulă mobilă, iar compilatorul se străduiește să se
asigure că tipurile întregi amestecate nu dau overflow.

În sfârșit, dacă convertești dintr-un tip în virgulă mobilă în altul,
compilatorul va încerca să facă o conversie exactă. Dacă nu poate, va face
cea mai bună aproximare de care e în stare. Dacă numărul e prea mare ca să
încapă în tipul în care convertești, *bum*: comportament nedefinit!

### 15.4.3 `void*` {#1543-void}

Tipul `void*` e interesant fiindcă poate fi convertit din sau în orice tip
de pointer.

```c
int x = 10;

void *p = &x;  // &x is type int*, but we store it in a void*

int *q = p;    // p is void*, but we store it in an int*
```

## 15.5 Conversii explicite {#155-explicit-conversions}

Sunt conversiile dintr-un tip în altul pe care trebuie să le ceri;
compilatorul nu le face pentru tine.

Poți converti dintr-un tip în altul atribuind un tip altuia cu un `=`.

Poți converti și explicit, cu un *cast* (conversie explicită).

### 15.5.1 Cast {#1551-casting}

Poți schimba explicit tipul unei expresii punând un tip nou între paranteze
în fața ei. Unii programatori C se strâmbă la practica asta, în afară de
cazul în care e absolut necesară, dar probabil vei da peste cod C care o
folosește.

Hai să facem un exemplu în care vrem să convertim un `int` într-un `long`
ca să-l putem stoca într-un `long`.

Atenție: exemplul e făcut special, iar cast-ul e în cazul ăsta complet
inutil, fiindcă expresia `x + 12` ar fi transformată automat în `long int`
ca să se potrivească cu tipul mai larg al lui `y`.

```c
int x = 10;
long int y = (long int)x + 12;
```

În exemplul ăsta, deși `x` era de tip `int` înainte, expresia
`(long int)x` are tipul `long int`. Spunem: „Facem cast lui `x` la
`long int`.”

Mai des vei vedea un cast folosit ca să convertească un `void*` într-un
anumit tip de pointer, ca să poată fi dereferențiat.

Un callback pentru funcția încorporată `qsort()` poate avea comportamentul
ăsta, fiindcă primește `void*`-uri:

```c
int compar(const void *elem1, const void *elem2)
{
    if (*((const int*)elem2) > *((const int*)elem1)) return 1;
    if (*((const int*)elem2) < *((const int*)elem1)) return -1;
    return 0;
}
```

Dar l-ai putea scrie la fel de clar și cu o atribuire:

```c
int compar(const void *elem1, const void *elem2)
{
    const int *e1 = elem1;
    const int *e2 = elem2;

    return *e2 - *e1;
}
```

Un loc unde vei vedea cast-uri mai des e atunci când vrei să eviți un
avertisment la afișarea valorilor de pointeri cu `%p`, folosit rar, care
devine pretențios cu orice altceva decât un `void*`:

```c
int x = 3490;
int *p = &x;

printf("%p\n", p);
```

generează avertismentul ăsta:

```text
warning: format ‘%p’ expects argument of type ‘void *’, but argument
         2 has type ‘int *’
```

Îl poți rezolva cu un cast:

```c
printf("%p\n", (void *)p);
```

Un alt loc e la schimbările explicite de pointer, dacă nu vrei să folosești
un `void*` intermediar, dar și astea sunt destul de rare:

```c
long x = 3490;
long *p = &x;
unsigned char *c = (unsigned char *)p;
```

Un al treilea loc unde e adesea necesar e la funcțiile de conversie a
caracterelor din
[`<ctype.h>`](https://beej.us/guide/bgclr/html/split/ctype.html)[^10],
unde ar trebui să faci cast valorilor cu semn îndoielnic la `unsigned char`
ca să eviți comportamentul nedefinit.

Încă o dată, cast-ul e rareori *necesar* în practică. Dacă te trezești că
faci cast, s-ar putea să existe alt mod de a face același lucru sau poate
faci cast fără să fie nevoie.

Sau poate chiar e necesar. Personal, încerc să-l evit, dar nu mi-e frică
să-l folosesc dacă trebuie.

[^1]: Sunt la fel, doar că `snprintf()` îți permite să specifici un număr
    maxim de bytes de scris, ceea ce te ferește să treci de sfârșitul
    string-ului. Deci e mai sigură.

[^2]: <https://en.wikipedia.org/wiki/ASCII>

[^3]: Trebuie să-i dăm lui `strtoul()` un pointer către `badchar`, altfel n-o
    să-l poată modifica în niciun fel pe care să-l vedem noi, la fel cum
    trebuie să dai unei funcții un pointer către un `int` dacă vrei ca funcția
    să poată schimba valoarea acelui `int`.

[^4]: Fiecare caracter are o valoare asociată în orice schemă de
    codificare a caracterelor.

[^5]: În practică, ce se întâmplă probabil în implementarea ta e că biții
    de ordin superior sunt pur și simplu aruncați din rezultat, așa că un
    număr pe 16 biți `0x1234`, convertit într-un număr pe 8 biți, ajunge
    `0x0034` sau, simplu, `0x34`.

[^6]: Încă o dată, în practică, ce se va întâmpla probabil pe sistemul tău
    e că tiparul de biți al originalului va fi trunchiat și apoi folosit
    pur și simplu ca să reprezinte numărul cu semn, în complement față de
    doi. De exemplu, sistemul meu ia un `unsigned char` cu valoarea `192` și
    îl convertește în `signed char` `-64`. În complement față de doi,
    tiparul de biți al ambelor numere e, în binar, `11000000`.

[^7]: Nu chiar – e aruncată pur și simplu, ca de obicei.

[^8]: Funcții cu un număr variabil de argumente.

[^9]: Asta se face rar, fiindcă se va plânge compilatorul, iar să ai un
    prototip e *Lucrul Corect*. Cred că asta încă merge din motive istorice,
    de dinainte să existe prototipurile.

[^10]: <https://beej.us/guide/bgclr/html/split/ctype.html>
