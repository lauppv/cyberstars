# 16 Tipuri IV: calificatori și specificatori {#16-types-iv-qualifiers-and-specifiers}

Acum că avem încă niște tipuri la activ, se pare că le putem da acestor
tipuri și niște atribute în plus, care le controlează comportamentul.
Acestea sunt *calificatorii de tip* (type qualifiers) și *specificatorii
de clasă de stocare* (storage-class specifiers).

## 16.1 Calificatori de tip {#161-type-qualifiers}

Ei îți vor permite să declari valori constante și, de asemenea, să-i dai
compilatorului indicii de optimizare pe care le poate folosi.

### 16.1.1 `const` {#1611-const}

Ăsta e cel mai des întâlnit calificator de tip. Înseamnă că variabila e
constantă, iar orice încercare de a o modifica se va termina cu un
compilator foarte nervos.

```c
const int x = 2;

x = 4;  // COMPILER PUKING SOUNDS, can't assign to a constant
```

Nu poți schimba o valoare `const`.

Vezi des `const` în listele de parametri ale funcțiilor:

```c
void foo(const int x)
{
    printf("%d\n", x + 30);  // OK, doesn't modify "x"
}
```

#### 16.1.1.1 `const` și pointerii {#16111-const-and-pointers}

Aici devine un pic ciudat, pentru că, la pointeri, există două folosiri
care au două sensuri.

În primul rând, putem face în așa fel încât să nu poți schimba lucrul spre
care arată pointerul. Faci asta punând `const` în față, lângă numele
tipului (înainte de asterisc), în declarația tipului.

```c
int x[] = {10, 20};
const int *p = x; 

p++;  // We can modify p, no problem

*p = 30; // Compiler error! Can't change what it points to
```

Oarecum derutant, aceste două lucruri sunt echivalente:

```c
const int *p;  // Can't modify what p points to
int const *p;  // Can't modify what p points to, just like above
```

Grozav, deci nu putem schimba lucrul spre care arată pointerul, dar putem
schimba pointerul însuși. Dar dacă vrem invers? Vrem să putem schimba ce
se află acolo unde arată pointerul, dar *nu* și pointerul însuși?

Mută pur și simplu `const` după asterisc în declarație:

```c
int *const p;   // We can't modify "p" with pointer arithmetic

p++;  // Compiler error!
```

Dar putem modifica ce se află acolo unde arată:

```c
int x = 10;
int *const p = &x;

*p = 20;   // Set "x" to 20, no problem
```

Poți face și ambele lucruri `const`:

```c
const int *const p;  // Can't modify p or *p!
```

În sfârșit, dacă ai mai multe niveluri de indirectare, ar trebui să pui
`const` pe nivelurile potrivite. Doar pentru că un pointer e `const` nu
înseamnă că și pointerul spre care arată trebuie să fie. Le poți stabili
explicit, ca în exemplele următoare:

```c
char **p;
p++;     // OK!
(*p)++;  // OK!

char **const p;
p++;     // Error!
(*p)++;  // OK!

char *const *p;
p++;     // OK!
(*p)++;  // Error!

char *const *const p;
p++;     // Error!
(*p)++;  // Error!
```

#### 16.1.1.2 Corectitudinea `const` {#16112-const-correctness}

Încă un lucru pe care trebuie să-l menționez e că compilatorul va da un
avertisment la ceva de genul ăsta:

```c
const int x = 20;
int *p = &x;
```

spunând ceva în sensul ăsta:

```text
initialization discards 'const' qualifier from pointer type target
```

Ce se întâmplă acolo?

Ei bine, trebuie să ne uităm la tipurile din cele două părți ale
atribuirii:

```c
    const int x = 20;
    int *p = &x;
//    ^       ^
//    |       |
//  int*    const int*
```

Compilatorul ne avertizează că valoarea din partea dreaptă a atribuirii
e `const`, dar cea din stânga nu e. Și compilatorul ne anunță că renunță
la „const-itatea” expresiei din dreapta.

Adică *putem* încerca totuși să facem următorul lucru, dar e pur și simplu
greșit. Compilatorul va da un avertisment, iar comportamentul e
nedefinit:

```c
const int x = 20;
int *p = &x;

*p = 40;  // Undefined behavior--maybe it modifies "x", maybe not!

printf("%d\n", x);  // 40, if you're lucky
```

### 16.1.2 `restrict` {#1612-restrict}

Pe scurt (TLDR): nu trebuie să-l folosești niciodată și îl poți ignora de
fiecare dată când îl vezi. Dacă îl folosești corect, probabil vei obține
un câștig de performanță. Dacă îl folosești greșit, vei obține
comportament nedefinit.

`restrict` e un indiciu pentru compilator că o anumită bucată de memorie
va fi accesată doar printr-un singur pointer și niciodată prin altul.
(Adică obiectul spre care arată pointerul `restrict` nu va avea niciun
alias.) Dacă un programator declară un pointer `restrict` și apoi
accesează obiectul spre care arată în alt mod (de exemplu, prin alt
pointer), comportamentul e nedefinit.

Practic îi spui lui C: „Hei, îți garantez că acest unic pointer e singurul
mod în care accesez memoria asta, iar dacă mint, poți să-mi tragi un
comportament nedefinit.”

Iar C folosește informația asta ca să facă anumite optimizări. De
exemplu, dacă dereferențiezi pointerul `restrict` în mod repetat într-o
buclă, C ar putea decide să țină rezultatul într-un registru și să
stocheze rezultatul final abia după ce bucla se termină. Dacă alt pointer
s-ar referi la aceeași memorie și ar accesa-o în buclă, rezultatele n-ar
fi corecte.

(Reține că `restrict` nu are niciun efect dacă în obiectul spre care se
arată nu se scrie niciodată. E vorba numai de optimizările din jurul
scrierilor în memorie.)

Hai să scriem o funcție care interschimbă două variabile și să folosim
cuvântul cheie `restrict` ca să-l asigurăm pe C că nu vom transmite
niciodată pointeri către același lucru. Iar apoi hai s-o dăm în bară și să
încercăm să transmitem pointeri către același lucru.

```c numbers
void swap(int *restrict a, int *restrict b)
{
    int t;

    t = *a;
    *a = *b;
    *b = t;
}

int main(void)
{
    int x = 10, y = 20;

    swap(&x, &y);  // OK! "a" and "b", above, point to different things

    swap(&x, &x);  // Undefined behavior! "a" and "b" are the same!
}
```

Dacă am scoate cuvintele cheie `restrict` de mai sus, ambele apeluri ar
funcționa fără probleme. Dar atunci compilatorul s-ar putea să nu mai
poată optimiza.

`restrict` are domeniu de vizibilitate de bloc, adică restricția ține doar
cât domeniul de vizibilitate în care e folosit. Dacă e în lista de
parametri a unei funcții, e în domeniul de vizibilitate de bloc al acelei
funcții.

Dacă pointerul restricționat arată spre un array, restricția se aplică
doar obiectelor individuale din array. Alți pointeri pot citi și scrie în
array atâta timp cât nu citesc sau scriu niciunul dintre elementele pe
care le atinge cel restricționat.

Dacă e în afara oricărei funcții, în domeniul de vizibilitate de fișier,
restricția acoperă tot programul.

Probabil îl vei vedea în funcțiile de bibliotecă, cum e `printf()`:

```c
int printf(const char * restrict format, ...);
```

Din nou, asta doar îi spune compilatorului că, în interiorul funcției
`printf()`, va exista un singur pointer care se referă la orice parte a
acelui string `format`.

O ultimă notă: dacă, dintr-un motiv oarecare, folosești notația de array
în parametrul funcției în loc de notația de pointer, poți folosi
`restrict` așa:

```c
void foo(int p[restrict])     // With no size

void foo(int p[restrict 10])  // Or with a size
```

Dar notația de pointer e mai des întâlnită.

### 16.1.3 `volatile` {#1613-volatile}

E puțin probabil să vezi asta sau să ai nevoie de ea, decât dacă lucrezi
direct cu hardware-ul.

`volatile` îi spune compilatorului că o valoare s-ar putea schimba pe la
spatele lui și că ar trebui citită din nou de fiecare dată.

Un exemplu ar fi atunci când compilatorul se uită în memorie la o adresă
care se actualizează continuu în culise, de exemplu un fel de
temporizator hardware.

Dacă compilatorul decide să optimizeze asta și să țină valoarea într-un
registru o perioadă mai lungă, valoarea din memorie se va actualiza, dar
schimbarea nu se va vedea în registru.

Declarând ceva `volatile`, îi spui compilatorului: „Hei, lucrul spre care
arată ăsta s-ar putea schimba oricând, din motive din afara codului
acestui program.”

```c
volatile int *p;
```

### 16.1.4 `_Atomic` {#1614-_atomic}

Aceasta e o funcționalitate opțională a lui C, despre care vom vorbi în
[capitolul despre operații atomice](chapter-atomics.md).

## 16.2 Specificatori de clasă de stocare {#162-storage-class-specifiers}

Specificatorii de clasă de stocare seamănă cu calificatorii de tip (type
quantifiers). Îi dau compilatorului mai multe informații despre tipul unei
variabile.

### 16.2.1 `auto` {#1621-auto}

Aproape că nu vezi niciodată acest cuvânt cheie, pentru că `auto` e
implicit pentru variabilele cu domeniu de vizibilitate de bloc. E subînțeles.

Acestea sunt la fel:

```c
{
    int a;         // auto is the default...
    auto int a;    // So this is redundant
}
```

Cuvântul cheie `auto` arată că obiectul are *durată de stocare automată*
(automatic storage duration). Adică există în domeniul de vizibilitate în
care e definit și e dealocat automat când se iese din acel domeniu.

O capcană a variabilelor automatice e că valoarea lor e nedeterminată
până când le inițializezi explicit. Spunem că sunt pline de date
„aleatoare” sau de „gunoi”, deși niciuna dintre variante nu mă face cu
adevărat fericit. În orice caz, nu vei ști ce e în ele dacă nu le
inițializezi.

Inițializează întotdeauna toate variabilele automatice înainte să le
folosești!

### 16.2.2 `static` {#1622-static}

Acest cuvânt cheie are două sensuri, în funcție de domeniul de
vizibilitate al variabilei: de fișier sau de bloc.

Hai să începem cu domeniul de vizibilitate de bloc.

#### 16.2.2.1 `static` în domeniul de vizibilitate de bloc {#16221-static-in-block-scope}

În cazul ăsta spunem, practic: „Vreau să existe o singură instanță a
acestei variabile, împărțită între apeluri.”

Adică valoarea ei se va păstra de la un apel la altul.

O variabilă `static` cu domeniu de vizibilitate de bloc și cu inițializator
va fi inițializată o singură dată, la pornirea programului, nu de fiecare
dată când e apelată funcția.

Hai să facem un exemplu:

```c numbers
#include <stdio.h>

void counter(void)
{
    static int count = 1;  // This is initialized one time

    printf("This has been called %d time(s)\n", count);

    count++;
}

int main(void)
{
    counter();  // "This has been called 1 time(s)"
    counter();  // "This has been called 2 time(s)"
    counter();  // "This has been called 3 time(s)"
    counter();  // "This has been called 4 time(s)"
}
```

Vezi cum se păstrează valoarea lui `count` între apeluri?

Un lucru de reținut e că variabilele `static` cu domeniu de vizibilitate de
bloc sunt inițializate implicit cu `0`.

```c
static int foo;      // Default starting value is `0`...
static int foo = 0;  // So the `0` assignment is redundant
```

În sfârșit, ține cont că, dacă scrii programe cu mai multe thread-uri,
trebuie să te asiguri că nu lași mai multe thread-uri să calce pe aceeași
variabilă.

#### 16.2.2.2 `static` în domeniul de vizibilitate de fișier {#16222-static-in-file-scope}

Când ieși la domeniul de vizibilitate de fișier, în afara oricărui bloc,
sensul se schimbă destul de mult.

Variabilele din domeniul de vizibilitate de fișier se păstrează deja între
apelurile de funcții, așa că acel comportament există deja.

În schimb, în contextul ăsta, `static` înseamnă că variabila nu e vizibilă
în afara acestui fișier sursă anume. Cam ca „globală”, dar doar în
fișierul ăsta.

Mai multe despre asta în secțiunea despre construirea programelor din mai
multe fișiere sursă.

### 16.2.3 `extern` {#1623-extern}

Specificatorul de clasă de stocare `extern` ne dă un mod de a ne referi la
obiecte din alte fișiere sursă.

Să zicem, de exemplu, că fișierul `bar.c` ar conține în întregime doar
asta:

```c numbers
// bar.c

int a = 37;
```

Doar atât. Declară un nou `int a` în domeniul de vizibilitate de fișier.

Dar dacă am avea un alt fișier sursă, `foo.c`, și am vrea să ne referim la
`a` din `bar.c`?

E ușor cu cuvântul cheie `extern`:

```c numbers
// foo.c

extern int a;

int main(void)
{
    printf("%d\n", a);  // 37, from bar.c!

    a = 99;

    printf("%d\n", a);  // Same "a" from bar.c, but it's now 99
}
```

Am fi putut pune `extern int a` și în domeniul de vizibilitate de bloc, iar
el s-ar fi referit tot la `a` din `bar.c`:

```c numbers
// foo.c

int main(void)
{
    extern int a;

    printf("%d\n", a);  // 37, from bar.c!

    a = 99;

    printf("%d\n", a);  // Same "a" from bar.c, but it's now 99
}
```

Acum, dacă `a` din `bar.c` ar fi fost marcat `static`, asta n-ar fi
funcționat. Variabilele `static` din domeniul de vizibilitate de fișier nu
sunt vizibile în afara acelui fișier.

O ultimă notă despre `extern` la funcții. Pentru funcții, `extern` e
implicit, așa că e redundant. Poți declara o funcție `static` dacă vrei să
fie vizibilă doar într-un singur fișier sursă.

### 16.2.4 `register` {#1624-register}

Acesta e un cuvânt cheie care îi sugerează compilatorului că variabila e
folosită des și că accesul la ea ar trebui făcut cât mai rapid posibil.
Compilatorul nu e obligat să fie de acord.

Acum, optimizatoarele compilatoarelor C moderne se pricep destul de bine
să-și dea seama singure de asta, așa că în ziua de azi îl vezi rar. Există
câteva argumente pentru folosirea lui, pe care le-am enumerat mai jos.
Totuși, pot spune sincer că nu l-am folosit niciodată în vreun cod C pe
care l-am scris.

Dar dacă trebuie neapărat:

```c numbers
#include <stdio.h>

int main(void)
{
    register int a;   // Make "a" as fast to use as possible.

    for (a = 0; a < 10; a++)
        printf("%d\n", a);
}
```

Vine totuși cu un preț. Nu poți lua adresa unui registru:

```c
register int a;
int *p = &a;    // COMPILER ERROR! Can't take address of a register
```

Același lucru e valabil pentru orice parte a unui array, pentru că e
comportament nedefinit să tratezi un array `register` ca pe un pointer. Ai
voie să-i iei `sizeof()`. Dar asta nu e chiar o victorie. Ceea ce înseamnă
că array-urile `register` sunt practic inutile.

Atât GCC, cât și Clang dau eroare la toate cele de mai jos (cu excepția
faptului că GCC, ciudat, nu dă eroare la `a[2]`, ci doar un avertisment,
dacă specifici `-pedantic`):

```c
register int a[] = {11, 22, 33, 44, 55};
int *p = a;       // Undefined behavior!
int b = *(a + 2); // Undefined behavior!
int c = a[2];     // Undefined behavior!
```

Faptul că nu poți lua adresa unei variabile `register` îi lasă
compilatorului mâna liberă să facă optimizări pe baza acestei presupuneri,
dacă nu și-a dat deja seama de ele. De asemenea, adăugarea lui `register`
la o variabilă `const` te împiedică să-i transmiți din greșeală pointerul
unei alte funcții care îi ignoră cu bună știință constanța[^1].

Puțină poveste istorică aici: adânc în interiorul procesorului există
niște mici „variabile” dedicate, numite
[*registre*](https://en.wikipedia.org/wiki/Processor_register)[^2]. Accesul
la ele e super rapid în comparație cu RAM-ul, așa că folosirea lor îți dă
un spor de viteză. Dar nu sunt în RAM, așa că nu au o adresă de memorie
asociată (de aceea nu le poți lua adresa și nici nu poți obține un pointer
la ele).

Dar, cum am spus, compilatoarele moderne se pricep foarte bine să producă
cod optim, folosind registrele ori de câte ori e posibil, indiferent dacă
ai specificat sau nu cuvântul cheie `register`. Mai mult, specificația le
permite să-l trateze pur și simplu ca și cum ai fi scris `auto`, dacă vor.
Așa că nicio garanție.

### 16.2.5 `_Thread_local` {#1625-_thread_local}

Când folosești mai multe thread-uri și ai niște variabile fie globale, fie
`static` cu domeniu de vizibilitate de bloc, acesta e un mod de a te
asigura că fiecare thread primește propria copie a variabilei. Asta te va
ajuta să eviți race condition-urile (condiții de cursă) și thread-urile care se calcă unele pe
altele pe bătături.

Dacă ești în domeniul de vizibilitate de bloc, trebuie să-l folosești
împreună cu `extern` sau cu `static`.

De asemenea, dacă incluzi `<threads.h>`, poți folosi mult mai
digerabilul `thread_local` ca alias pentru mai urâtul `_Thread_local`.

Mai multe informații găsești în [secțiunea despre
thread-uri](multithreading.md#3961-_thread_local-storage-class).

[^1]: <https://gustedt.wordpress.com/2010/08/17/a-common-misconsception-the-register-keyword/>

[^2]: <https://en.wikipedia.org/wiki/Processor_register>
