# 41 Specificatori de funcție, specificatori/operatori de aliniere {#41-function-specifiers-alignment-specifiersoperators}

Din experiența mea, astea nu se folosesc cine știe ce, dar le acoperim aici
de dragul completitudinii.

## 41.1 Specificatori de funcție {#411-function-specifiers}

Când declari o funcție, îi poți da compilatorului câteva indicii despre cum
ar putea fi sau vor fi folosite funcțiile. Asta îi permite sau îl
încurajează pe compilator să facă anumite optimizări.

### 41.1.1 `inline` pentru viteză – poate {#4111-inline-for-speedmaybe}

Poți declara o funcție inline așa:

```c
static inline int add(int x, int y) {
    return x + y;
}
```

Asta e menit să-l încurajeze pe compilator să facă apelul funcției cât se
poate de rapid. Iar, istoric, un mod de a face asta era *inlining*-ul, adică
corpul funcției era pus în întregime acolo unde se făcea apelul. Asta evita
tot costul pregătirii apelului de funcție și al desfacerii lui, cu prețul
unui cod mai mare, pentru că funcția era copiată peste tot în loc să fie
refolosită.

Lucrurile de ținut minte, pe scurt și pe repede, sunt:

1.  Probabil nu ai nevoie să folosești `inline` pentru viteză.
    Compilatoarele moderne știu ce e mai bine.

2.  Dacă totuși îl folosești pentru viteză, folosește-l cu domeniu de
    vizibilitate de fișier, adică `static inline`. Așa eviți regulile
    încâlcite ale legării externe (external linkage) și ale funcțiilor
    inline.

Oprește-te din citit secțiunea asta acum.

Îți place să suferi, nu?

Hai să încercăm să lăsăm `static` deoparte.

```c numbers
#include <stdio.h>

inline int add(int x, int y)
{
    return x + y;
}

int main(void)
{
    printf("%d\n", add(1, 2));
}
```

`gcc` dă o eroare de linker la `add()`[^1]. Specificația cere ca, dacă ai o
funcție inline non-`extern`, să dai și o versiune cu legare externă.

Deci ar trebui să ai o versiune `extern` în altă parte ca să meargă asta.
Dacă compilatorul are atât o funcție `inline` în fișierul curent, cât și o
versiune externă a aceleiași funcții în altă parte, el alege pe care s-o
apeleze. Așa că îți recomand călduros să fie la fel.

Un alt lucru pe care îl poți face e să declari funcția `extern inline`. Asta
va încerca s-o facă inline în același fișier (pentru viteză), dar va crea și
o versiune cu legare externă.

### 41.1.2 `noreturn` și `_Noreturn` {#4112-noreturn-and-_noreturn}

Asta îi arată compilatorului că o anumită funcție nu se va întoarce
niciodată la cel care a apelat-o, adică programul se va termina printr-un
mecanism oarecare înainte ca funcția să returneze.

Îi permite compilatorului să facă, poate, niște optimizări în jurul apelului
de funcție.

Îți permite și să le arăți altor programatori că o parte din logica
programului depinde de faptul că o funcție *nu* returnează.

Probabil nu vei avea niciodată nevoie să folosești asta, dar o vei vedea la
unele apeluri din bibliotecă, cum ar fi
[`exit()`](https://beej.us/guide/bgclr/html/split/stdlib.html#man-exit)[^2]
și
[`abort()`](https://beej.us/guide/bgclr/html/split/stdlib.html#man-abort)[^3].

Cuvântul cheie predefinit e `_Noreturn`, dar, dacă nu-ți strică codul
existent, toată lumea ți-ar recomanda să incluzi `<stdnoreturn.h>` și să
folosești în schimb `noreturn`, mai ușor de citit.

E comportament nedefinit dacă o funcție specificată ca `noreturn` chiar
returnează. E necinstit din punct de vedere computațional, vezi tu.

Iată un exemplu de folosire corectă a lui `noreturn`:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <stdnoreturn.h>

noreturn void foo(void) // This function should never return!
{
    printf("Happy days\n");

    exit(1);            // And it doesn't return--it exits here!
}

int main(void)
{
    foo();
}
```

Dacă compilatorul detectează că o funcție `noreturn` ar putea returna, s-ar
putea să te avertizeze, ca să te ajute.

Dacă înlocuiesc funcția `foo()` cu asta:

```c
noreturn void foo(void)
{
    printf("Breakin' the law\n");
}
```

primesc un avertisment:

```text
foo.c:7:1: warning: function declared 'noreturn' should not return
```

## 41.2 Specificatori și operatori de aliniere {#412-alignment-specifiers-and-operators}

[*Alinierea*](https://en.wikipedia.org/wiki/Data_structure_alignment)[^4] e despre multiplii de adrese
la care pot fi stocate obiectele. Poți stoca asta la orice adresă? Sau
trebuie să fie o adresă de început divizibilă cu 2? Sau cu 8? Sau cu 16?

Dacă scrii ceva de nivel jos, cum ar fi un alocator de memorie care
comunică cu sistemul de operare, s-ar putea să trebuiască să ții cont de
asta. Majoritatea programatorilor își fac toată cariera fără să folosească
funcționalitatea asta în C.

### 41.2.1 `alignas` și `_Alignas` {#4121-alignas-and-_alignas}

Asta nu e o funcție. E mai degrabă un *specificator de aliniere* pe care îl
poți folosi la declararea unei variabile.

Specificatorul predefinit e `_Alignas`, dar header-ul `<stdalign.h>` îl
definește ca `alignas`, ca să arate mai bine.

Dacă ai nevoie ca un `char` să fie aliniat ca un `int`, îl poți forța așa
când îl declari:

```c
char alignas(int) c;
```

Poți da și o valoare sau o expresie constantă pentru aliniere. Trebuie să
fie ceva suportat de sistem, dar specificația se oprește înainte să impună ce
valori poți pune acolo. Puterile mici ale lui 2 (1, 2, 4, 8 și 16) sunt în
general alegeri sigure.

```c
char alignas(8) c;   // align on 8-byte boundaries
```

Dacă vrei să aliniezi la alinierea maximă folosită de sistemul tău, include
`<stddef.h>` și folosește tipul `max_align_t`, așa:

```c
char alignas(max_align_t) c;
```

Ai putea, în principiu, să *supra-aliniezi* (over-align) specificând o
aliniere mai mare decât cea a lui `max_align_t`, dar dacă așa ceva e permis
sau nu depinde de sistem.

### 41.2.2 `alignof` și `_Alignof` {#4122-alignof-and-_alignof}

Operatorul ăsta returnează multiplul de adresă pe care îl folosește un anumit
tip pentru aliniere pe sistemul respectiv. De exemplu, poate că `char`-urile
sunt aliniate la fiecare adresă, iar `int`-urile la fiecare 4 adrese.

Operatorul predefinit e `_Alignof`, dar header-ul `<stdalign.h>` îl
definește ca `alignof`, dacă vrei să pari mai cool.

Iată un program care afișează alinierile pentru o varietate de tipuri
diferite. Din nou, ele vor diferi de la un sistem la altul. Reține că tipul
`max_align_t` îți dă alinierea maximă folosită de sistem.

```c numbers
#include <stdalign.h>
#include <stdio.h>     // for printf()
#include <stddef.h>    // for max_align_t

struct t {
    int a;
    char b;
    float c;
};

int main(void)
{
    printf("char       : %zu\n", alignof(char));
    printf("short      : %zu\n", alignof(short));
    printf("int        : %zu\n", alignof(int));
    printf("long       : %zu\n", alignof(long));
    printf("long long  : %zu\n", alignof(long long));
    printf("double     : %zu\n", alignof(double));
    printf("long double: %zu\n", alignof(long double));
    printf("struct t   : %zu\n", alignof(struct t));
    printf("max_align_t: %zu\n", alignof(max_align_t));
}
```

Ieșirea pe sistemul meu:

```text
char       : 1
short      : 2
int        : 4
long       : 8
long long  : 8
double     : 8
long double: 16
struct t   : 16
max_align_t: 16
```

## 41.3 Funcția `memalignment()` {#413-memalignment-function}

Nou în C23!

(Atenție: niciunul dintre compilatoarele mele nu suportă încă funcția asta,
așa că, în mare, codul nu e testat.)

`alignof` e grozav dacă știi tipul datelor tale. Dar ce faci dacă ești
*jalnic de ignorant* în privința tipului și ai doar un pointer către date?

Cum s-ar putea întâmpla asta măcar?

Păi, cu bunul nostru prieten `void*`, bineînțeles. Nu-l putem da lui
`alignof`, dar ce facem dacă trebuie să știm alinierea lucrului către care
arată?

Am vrea să știm asta dacă suntem pe punctul de a folosi memoria pentru ceva
care are nevoi importante de aliniere. De exemplu, tipurile atomice și cele
cu virgulă mobilă se poartă adesea urât dacă nu sunt aliniate corect.

Deci cu funcția asta putem verifica alinierea unor date atâta timp cât avem
un pointer către ele, chiar dacă e un `void*`.

Hai să facem un test rapid ca să vedem dacă un pointer void e bine aliniat
pentru a fi folosit ca tip atomic și, dacă da, să luăm o variabilă ca să-l
folosim ca tipul acela:

```c
void foo(void *p)
{
    if (memalignment(p) >= alignof(atomic int)) {
        atomic int *i = p;
        do_things(i);
    } else
        puts("This pointer is no good as an atomic int\n");

...
```

Bănuiesc că rar (probabil până la niciodată) vei avea nevoie să folosești
funcția asta, dacă nu faci niște chestii de nivel jos.

Și asta e tot. Alinierea!

[^1]: Doar dacă nu compilezi cu optimizările pornite (probabil)! Dar cred că,
    atunci când face asta, nu se comportă conform specificației.

[^2]: <https://beej.us/guide/bgclr/html/split/stdlib.html#man-exit>

[^3]: <https://beej.us/guide/bgclr/html/split/stdlib.html#man-abort>

[^4]: <https://en.wikipedia.org/wiki/Data_structure_alignment>
