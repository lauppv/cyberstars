# 20 `struct`-uri II: mai multă distracție cu `struct`-uri {#20-structs-ii-more-fun-with-structs}

Se pare că poți face cu `struct`-urile mult mai multe decât am discutat
până acum, dar e doar o grămadă mare de lucruri diverse. Așa că le aruncăm
în capitolul ăsta.

Dacă te descurci cu elementele de bază despre `struct`-uri, aici îți poți
completa cunoștințele.

## 20.1 Inițializarea `struct`-urilor imbricate și a array-urilor {#201-initializers-of-nested-structs-and-arrays}

Îți amintești cum puteai [inițializa membrii unei structuri cam
așa](structs.md#82-struct-initializers)?

```c
struct foo x = {.a=12, .b=3.14};
```

Se pare că inițializările astea au mai multă putere decât am spus la
început. Ce emoție!

În primul rând, dacă ai o substructură imbricată ca mai jos, poți inițializa
membrii acelei substructuri urmând numele variabilelor din aproape în
aproape:

```c
struct foo x = {.a.b.c=12};
```

Hai să ne uităm la un exemplu:

```c numbers
#include <stdio.h>

struct cabin_information {
    int window_count;
    int o2level;
};

struct spaceship {
    char *manufacturer;
    struct cabin_information ci;
};

int main(void)
{
    struct spaceship s = {
        .manufacturer="General Products",
        .ci.window_count = 8,   // <-- NESTED INITIALIZER!
        .ci.o2level = 21
    };

    printf("%s: %d seats, %d%% oxygen\n",
        s.manufacturer, s.ci.window_count, s.ci.o2level);
}
```

Uită-te la liniile 16-17! Acolo inițializăm membrii lui
`struct cabin_information` în definiția lui `s`, `struct spaceship`-ul
nostru.

Și iată încă o variantă pentru aceeași inițializare – de data asta facem
ceva care arată mai standard, dar ambele abordări merg:

```c numbers=15
    struct spaceship s = {
        .manufacturer="General Products",
        .ci={
            .window_count = 8,
            .o2level = 21
        }
    };
```

Acum, ca și cum informațiile de mai sus n-ar fi destul de spectaculoase,
putem amesteca acolo și inițializări de array-uri.

Hai să schimbăm un pic exemplul ca să avem acolo un array cu informații
despre pasageri, și putem vedea cum funcționează și acolo inițializările.

```c numbers
#include <stdio.h>

struct passenger {
    char *name;
    int covid_vaccinated; // Boolean
};

#define MAX_PASSENGERS 8

struct spaceship {
    char *manufacturer;
    struct passenger passenger[MAX_PASSENGERS];
};

int main(void)
{
    struct spaceship s = {
        .manufacturer="General Products",
        .passenger = {
            // Initialize a field at a time
            [0].name = "Gridley, Lewis",
            [0].covid_vaccinated = 0,

            // Or all at once
            [7] = {.name="Brown, Teela", .covid_vaccinated=1},
        }
    };

    printf("Passengers for %s ship:\n", s.manufacturer);

    for (int i = 0; i < MAX_PASSENGERS; i++)
        if (s.passenger[i].name != NULL)
            printf("    %s (%svaccinated)\n",
                s.passenger[i].name,
                s.passenger[i].covid_vaccinated? "": "not ");
}
```

## 20.2 `struct`-uri anonime {#202-anonymous-structs}

Astea sunt „`struct`-ul fără nume”. Le pomenim și în secțiunea despre
[`typedef`](typedef-making-new-types.md#1021-typedef-and-structs), dar le
reîmprospătăm aici.

Iată un `struct` obișnuit:

```c
struct animal {
    char *name;
    int leg_count, speed;
};
```

Și iată echivalentul anonim:

```c
struct {              // <-- No name!
    char *name;
    int leg_count, speed;
};
```

Bineeeee. Deci avem un `struct`, dar n-are nume, așa că n-avem cum să-l
folosim mai târziu? Pare destul de inutil.

Recunosc, în exemplul ăla chiar e. Dar tot îl putem folosi în câteva
feluri.

Unul e rar, dar, fiindcă `struct`-ul anonim reprezintă un tip, putem pur și
simplu să punem după el niște nume de variabile și să le folosim.

```c
struct {                   // <-- No name!
    char *name;
    int leg_count, speed;
} a, b, c;                 // 3 variables of this struct type

a.name = "antelope";
c.leg_count = 4;           // for example
```

Dar nici asta nu e chiar așa de util.

Mult mai des întâlnită e folosirea `struct`-urilor anonime cu un `typedef`,
ca să-l putem folosi mai târziu (de exemplu, ca să dăm variabile
funcțiilor).

```c
typedef struct {                   // <-- No name!
    char *name;
    int leg_count, speed;
} animal;                          // New type: animal

animal a, b, c;

a.name = "antelope";
c.leg_count = 4;           // for example
```

Personal, nu folosesc prea multe `struct`-uri anonime. Mi se pare mai
plăcut să văd tot `struct animal` înaintea numelui variabilei într-o
declarație.

Dar asta e doar, gen, părerea mea, frate.

## 20.3 `struct`-uri autoreferențiale {#203-self-referential-structs}

Pentru orice structură de date de tip graf, e util să poți avea pointeri
către nodurile/vârfurile conectate. Dar asta înseamnă că, în definiția unui
nod, trebuie să ai un pointer către un nod. E povestea cu oul și găina!

Dar se pare că în C poți face asta fără nicio problemă.

De exemplu, iată un nod de listă înlănțuită:

```c
struct node {
    int data;
    struct node *next;
};
```

E important de observat că `next` e un pointer. Asta e ce permite ca totul
să se compileze măcar. Chiar dacă compilatorul încă nu știe cum arată
întregul `struct node`, toți pointerii au aceeași dimensiune.

Iată un program cu o listă înlănțuită, cam de doi bani, ca să-l testăm:

```c numbers
#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

int main(void)
{
    struct node *head;

    // Hackishly set up a linked list (11)->(22)->(33)
    head = malloc(sizeof(struct node));
    head->data = 11;
    head->next = malloc(sizeof(struct node));
    head->next->data = 22;
    head->next->next = malloc(sizeof(struct node));
    head->next->next->data = 33;
    head->next->next->next = NULL;

    // Traverse it
    for (struct node *cur = head; cur != NULL; cur = cur->next) {
        printf("%d\n", cur->data);
    }
}
```

Dacă îl rulezi, afișează:

```text
11
22
33
```

## 20.4 Membri array flexibili {#204-flexible-array-members}

Pe vremuri, în zilele bune de altădată, când oamenii cioplau codul C din
lemn, unii s-au gândit că ar fi tare dacă ar putea aloca `struct`-uri care
să aibă la sfârșit array-uri de lungime variabilă.

Vreau să fie clar că prima parte a secțiunii e felul vechi de a face
lucrurile, iar după aceea le vom face în felul nou.

De exemplu, poate ai putea defini un `struct` care să țină string-uri și
lungimea string-ului. Ar avea o lungime și un array care să țină datele.
Poate ceva de genul ăsta:

```c
struct len_string {
    int length;
    char data[8];
};
```

Dar aici `8` e scris direct în cod ca lungime maximă a unui string, iar asta
nu e mult. Ce-ar fi dacă am face ceva *isteț* și am aloca pur și simplu cu
`malloc()` niște spațiu în plus la sfârșit, după struct, și apoi am lăsa
datele să dea pe dinafară în spațiul ăla?

Hai să facem asta și apoi să mai alocăm încă 40 de bytes pe deasupra:

```c
struct len_string *s = malloc(sizeof *s + 40);
```

Fiindcă `data` e ultimul câmp din `struct`, dacă dăm pe dinafară din câmpul
ăla, ajungem în spațiul pe care l-am alocat deja! Din motivul ăsta, trucul
merge doar dacă array-ul scurt e *ultimul* câmp din `struct`.

```c
// Copy more than 8 bytes!

strcpy(s->data, "Hello, world!");  // Won't crash. Probably.
```

De fapt, exista o soluție de ocolire des folosită la compilatoare, în care
alocai la sfârșit un array de lungime zero:

```c
struct len_string {
    int length;
    char data[0];
};
```

Și apoi fiecare byte în plus pe care îl alocai era gata de folosit în
string-ul ăla.

Fiindcă `data` e ultimul câmp din `struct`, dacă dăm pe dinafară din câmpul
ăla, ajungem în spațiul pe care l-am alocat deja!

```c
// Copy more than 8 bytes!

strcpy(s->data, "Hello, world!");  // Won't crash. Probably.
```

Dar, desigur, accesul efectiv la datele de după sfârșitul array-ului ăluia
e comportament nedefinit! În vremurile astea moderne, nu ne mai coborâm să
recurgem la asemenea sălbăticii.

Din fericire pentru noi, putem obține același efect în C99 și mai târziu,
dar acum e legal.

Hai doar să schimbăm definiția de mai sus ca array-ul să nu aibă
dimensiune[^1]:

```c
struct len_string {
    int length;
    char data[];
};
```

Din nou, asta merge doar dacă membrul array flexibil e *ultimul* câmp din
`struct`.

Și apoi putem aloca tot spațiul pe care îl vrem pentru string-urile alea,
alocând cu `malloc()` mai mult decât `struct len_string`, cum facem în
exemplul ăsta, care face un `struct len_string` nou dintr-un string C:

```c
struct len_string *len_string_from_c_string(char *s)
{
    int len = strlen(s);

    // Allocate "len" more bytes than we'd normally need
    struct len_string *ls = malloc(sizeof *ls + len);

    ls->length = len;

    // Copy the string into those extra bytes
    memcpy(ls->data, s, len);

    return ls;
}
```

## 20.5 Bytes de padding {#205-padding-bytes}

Ai grijă: C are voie să adauge bytes de padding în interiorul sau după un
`struct`, cum crede de cuviință. Nu te poți baza pe faptul că membrii vor fi
unul lângă altul în memorie[^2].

Hai să ne uităm la programul ăsta. Afișăm două numere. Unul e suma
`sizeof`-urilor tipurilor câmpurilor, luate pe rând. Celălalt e `sizeof`-ul
întregului `struct`.

Te-ai aștepta să fie la fel. Dimensiunea întregului e dimensiunea sumei
părților lui, nu?

```c numbers
#include <stdio.h>

struct foo {
    int a;
    char b;
    int c;
    char d;
};

int main(void)
{
    printf("%zu\n", sizeof(int) +
                    sizeof(char) +
                    sizeof(int) +
                    sizeof(char));
    printf("%zu\n", sizeof(struct foo));
}
```

Dar pe sistemul meu asta afișează:

```text
10
16
```

Nu sunt la fel! Compilatorul a adăugat 6 bytes de padding ca să-l ajute să
fie mai performant. Poate cu compilatorul tău ai obținut altă ieșire, dar,
dacă nu-l forțezi, nu poți fi sigur că nu există padding.

## 20.6 `offsetof` {#206-offsetof}

În secțiunea anterioară am văzut că compilatorul poate băga bytes de padding
după bunul plac în interiorul unei structuri.

Ce-ar fi dacă am avea nevoie să știm unde sunt? Putem măsura asta cu
`offsetof`, definit în `<stddef.h>`.

Hai să modificăm codul de mai sus ca să afișeze offset-urile (pozițiile)
fiecărui câmp din `struct`:

```c numbers
#include <stdio.h>
#include <stddef.h>

struct foo {
    int a;
    char b;
    int c;
    char d;
};

int main(void)
{
    printf("%zu\n", offsetof(struct foo, a));
    printf("%zu\n", offsetof(struct foo, b));
    printf("%zu\n", offsetof(struct foo, c));
    printf("%zu\n", offsetof(struct foo, d));
}
```

La mine, asta afișează:

```text
0
4
8
12
```

ceea ce arată că folosim 4 bytes pentru fiecare câmp. E un pic ciudat,
fiindcă `char` are doar 1 byte, nu? Compilatorul pune 3 bytes de padding
după fiecare `char`, ca toate câmpurile să aibă 4 bytes. Probabil că așa va
rula mai repede pe procesorul meu.

## 20.7 OOP fals {#207-fake-oop}

Există un truc ușor abuziv, oarecum în stil OOP, pe care îl poți face cu
`struct`-urile.

Fiindcă pointerul către `struct` e același cu un pointer către primul
element al `struct`-ului, poți face liniștit cast de la un pointer către
`struct` la un pointer către primul element.

Asta înseamnă că putem pregăti o situație ca asta:

```c
struct parent {
    int a, b;
};

struct child {
    struct parent super;  // MUST be first
    int c, d;
};
```

Apoi putem da un pointer către un `struct child` unei funcții care așteaptă
fie asta, *fie* un pointer către un `struct parent`!

Fiindcă `struct parent super` e primul element din `struct child`, un
pointer către orice `struct child` e același cu un pointer către câmpul ăla
`super`[^3].

Hai să pregătim aici un exemplu. Facem `struct`-uri ca mai sus, dar apoi
dăm un pointer către un `struct child` unei funcții care are nevoie de un
pointer către un `struct parent`… și tot va merge.

```c numbers
#include <stdio.h>

struct parent {
    int a, b;
};

struct child {
    struct parent super;  // MUST be first
    int c, d;
};

// Making the argument `void*` so we can pass any type into it
// (namely a struct parent or struct child)
void print_parent(void *p)
{
    // Expects a struct parent--but a struct child will also work
    // because the pointer points to the struct parent in the first
    // field:
    struct parent *self = p;

    printf("Parent: %d, %d\n", self->a, self->b);
}

void print_child(struct child *self)
{
    printf("Child: %d, %d\n", self->c, self->d);
}

int main(void)
{
    struct child c = {.super.a=1, .super.b=2, .c=3, .d=4};

    print_child(&c);
    print_parent(&c);  // Also works even though it's a struct child!
}
```

Vezi ce am făcut pe ultima linie din `main()`? Am apelat `print_parent()`,
dar i-am dat ca argument un `struct child*`! Chiar dacă `print_parent()`
are nevoie ca argumentul să arate către un `struct parent`, *scăpăm basma
curată*, fiindcă primul câmp din `struct child` e un `struct parent`.

Din nou, asta merge fiindcă un pointer către un `struct` are aceeași
valoare ca un pointer către primul câmp din `struct`-ul ăla.

Totul se sprijină pe partea asta din specificație:

> **§6.7.2.1¶15** \[…\] Un pointer către un obiect structură, convertit
> în mod corespunzător, arată către membrul său inițial \[…\], și
> invers.

și

> **§6.5¶7** Valoarea stocată a unui obiect trebuie accesată doar printr-o
> expresie lvalue care are unul dintre următoarele tipuri:
>
> - un tip compatibil cu tipul efectiv al obiectului
> - \[…\]

și pe presupunerea mea că „convertit în mod corespunzător” înseamnă „cu
cast la tipul efectiv al membrului inițial”.

## 20.8 Câmpuri de biți {#208-bit-fields}

Din experiența mea, astea se folosesc rar, dar s-ar putea să le vezi din
când în când prin cod, mai ales în aplicațiile de nivel mai jos care
împachetează biți împreună în spații mai mari.

Hai să ne uităm la niște cod care să arate un caz de utilizare:

```c numbers
#include <stdio.h>

struct foo {
    unsigned int a;
    unsigned int b;
    unsigned int c;
    unsigned int d;
};

int main(void)
{
    printf("%zu\n", sizeof(struct foo));
}
```

La mine, asta afișează `16`. Ceea ce are sens, fiindcă pe sistemul meu
`unsigned`-urile au 4 bytes.

Dar ce-ar fi dacă am ști că toate valorile care vor fi stocate în `a` și
`b` încap în 5 biți, iar valorile din `c` și `d` încap în 3 biți? Asta face
în total doar 16 biți. De ce să avem 128 de biți rezervați pentru ele dacă
vom folosi doar 16?

Ei bine, îi putem spune lui C să încerce, frumos, te rog, să împacheteze
valorile astea. Putem specifica numărul maxim de biți pe care îi pot ocupa
valorile (de la 1 până la dimensiunea tipului care le conține).

Facem asta punând două puncte după numele câmpului, urmate de lățimea
câmpului în biți.

```c numbers=3
struct foo {
    unsigned int a:5;
    unsigned int b:5;
    unsigned int c:3;
    unsigned int d:3;
};
```

Acum, când îl întreb pe C cât de mare e `struct foo`-ul meu, îmi spune 4!
Avea 16 bytes, dar acum are doar 4. A „împachetat” cele 4 valori în 4
bytes, ceea ce înseamnă o economie de memorie de patru ori.

Compromisul e, desigur, că în câmpurile de 5 biți încap doar valori de la
0 la 31, iar în câmpurile de 3 biți doar valori de la 0 la 7. Dar, la urma
urmei, viața e făcută din compromisuri.

### 20.8.1 Câmpuri de biți care nu sunt alăturate {#2081-non-adjacent-bit-fields}

O capcană: C combină doar câmpurile de biți **alăturate**. Dacă sunt
întrerupte de câmpuri care nu sunt câmpuri de biți, nu economisești nimic:

```c
struct foo {            // sizeof(struct foo) == 16 (for me)
    unsigned int a:1;   // since a is not adjacent to c.
    unsigned int b;
    unsigned int c:1;
    unsigned int d;
};
```

În exemplul ăsta, fiindcă `a` nu e alăturat lui `c`, amândouă sunt
„împachetate” fiecare în `int`-ul lui.

Deci avem câte un `int` pentru fiecare dintre `a`, `b`, `c` și `d`. Fiindcă
`int`-urile mele au 4 bytes, asta face un total de 16 bytes.

O rearanjare rapidă aduce o economie de spațiu, de la 16 bytes la 12 bytes
(pe sistemul meu):

```c
struct foo {            // sizeof(struct foo) == 12 (for me)
    unsigned int a:1;
    unsigned int c:1;
    unsigned int b;
    unsigned int d;
};
```

Și acum, fiindcă `a` e lângă `c`, compilatorul le pune împreună într-un
singur `int`.

Deci avem un `int` pentru `a` și `c` combinate și câte un `int` pentru `b`
și `d`. În total 3 `int`-uri, adică 12 bytes.

Pune toate câmpurile de biți împreună ca să-l faci pe compilator să le
combine.

### 20.8.2 `int`-uri cu semn sau fără semn {#2082-signed-or-unsigned-ints}

Dacă declari un câmp de biți doar ca `int`, compilatoarele diferite îl vor
trata ca `signed` sau ca `unsigned`. La fel ca în situația cu `char`.

Spune clar dacă vrei cu semn sau fără semn când folosești câmpuri de biți.

### 20.8.3 Câmpuri de biți fără nume {#2083-unnamed-bit-fields}

În anumite situații speciale, s-ar putea să ai nevoie să rezervi niște biți
din motive legate de hardware, fără să ai nevoie să-i folosești în cod.

De exemplu, să zicem că ai un byte în care primii 2 biți de sus au un sens,
ultimul bit de jos are un sens, dar cei 5 biți din mijloc nu sunt folosiți
de tine[^4].

*Am putea* face ceva de genul ăsta:

```c
struct foo {
    unsigned char a:2;
    unsigned char dummy:5;
    unsigned char b:1;
};
```

Și asta merge – în cod folosim `a` și `b`, dar niciodată `dummy`. E acolo
doar ca să mănânce 5 biți, ca să ne asigurăm că `a` și `b` sunt în pozițiile
„cerute” (de exemplul ăsta artificial) în interiorul byte-ului.

C ne dă un mod de a face curat aici: *câmpurile de biți fără nume*. În
cazul ăsta poți lăsa pur și simplu numele (`dummy`) deoparte, iar C e cât se
poate de mulțumit, cu același efect:

```c
struct foo {
    unsigned char a:2;
    unsigned char :5;   // <-- unnamed bit-field!
    unsigned char b:1;
};
```

### 20.8.4 Câmpuri de biți fără nume, de lățime zero {#2084-zero-width-unnamed-bit-fields}

Încă niște ciudățenii pe aici… Să zicem că împachetai biți într-un
`unsigned int` și aveai nevoie ca niște câmpuri de biți alăturate să fie
împachetate în *următorul* `unsigned int`.

Adică, dacă faci asta:

```c
struct foo {
    unsigned int a:1;
    unsigned int b:2;
    unsigned int c:3;
    unsigned int d:4;
};
```

compilatorul le împachetează pe toate într-un singur `unsigned int`. Dar
dacă aveai nevoie de `a` și `b` într-un `int`, și de `c` și `d` în altul?

Există o soluție pentru asta: pune un câmp de biți fără nume, de lățime `0`,
acolo unde vrei ca compilatorul să o ia de la capăt cu împachetarea biților
într-un alt `int`:

```c
struct foo {
    unsigned int a:1;
    unsigned int b:2;
    unsigned int :0;   // <--Zero-width unnamed bit-field
    unsigned int c:3;
    unsigned int d:4;
};
```

E analog cu un salt de pagină explicit într-un editor de text. Îi spui
compilatorului: „Nu mai împacheta biți în `unsigned`-ul ăsta și începe să-i
împachetezi în următorul.”

Adăugând câmpul de biți fără nume, de lățime zero, în locul ăla,
compilatorul pune `a` și `b` într-un `unsigned int`, iar `c` și `d` în alt
`unsigned int`. Două în total, adică o dimensiune de 8 bytes pe sistemul meu
(`unsigned int`-urile au câte 4 bytes).

## 20.9 Uniuni {#209-unions}

Astea sunt practic la fel ca `struct`-urile, doar că se suprapun câmpurile
în memorie. `union`-ul va fi doar atât de mare cât să încapă cel mai mare
câmp și poți folosi doar un câmp odată.

E un mod de a refolosi același spațiu de memorie pentru diferite tipuri de
date.

Le declari exact ca pe `struct`-uri, doar că scrii `union`. Uită-te la
asta:

```c
union foo {
    int a, b, c, d, e, f;
    float g, h;
    char i, j, k, l;
};
```

Ei bine, sunt multe câmpuri. Dacă ăsta ar fi fost un `struct`, sistemul meu
mi-ar spune că are nevoie de 36 de bytes ca să le țină pe toate.

Dar e un `union`, așa că toate câmpurile astea se suprapun în aceeași
bucată de memorie. Cel mai mare e `int` (sau `float`), care ocupă 4 bytes
pe sistemul meu. Și, într-adevăr, dacă cer `sizeof`-ul lui `union foo`, îmi
spune 4!

Compromisul e că, în mod portabil, poți folosi doar unul dintre câmpurile
astea odată. Totuși…

### 20.9.1 Uniuni și type punning {#2091-unions-and-type-punning}

Poți, în mod neportabil, să scrii într-un câmp al unui `union` și să citești
din altul!

Asta se numește [type punning](https://en.wikipedia.org/wiki/Type_punning)[^5]
(reinterpretarea tipului), și l-ai folosi dacă chiar ai ști ce faci, de
obicei într-un fel de programare de nivel jos.

Fiindcă membrii unei uniuni împart aceeași memorie, dacă scrii într-un
membru îi afectezi inevitabil pe ceilalți. Și dacă citești dintr-unul ce a
fost scris în altul, obții niște efecte ciudate.

```c numbers
#include <stdio.h>

union foo {
    float b;
    short a;
};

int main(void)
{
    union foo x;

    x.b = 3.14159;

    printf("%f\n", x.b);  // 3.14159, fair enough

    printf("%d\n", x.a);  // But what about this?
}
```

Pe sistemul meu, asta afișează:

```text
3.141590
4048
```

pentru că, pe dedesubt, reprezentarea obiectului pentru float-ul `3.14159`
era aceeași cu reprezentarea obiectului pentru short-ul `4048`. Pe sistemul
meu. Rezultatele tale pot fi diferite.

### 20.9.2 Pointeri către `union`-uri {#2092-pointers-to-unions}

Dacă ai un pointer către un `union`, poți face cast pointerului ăluia la
oricare dintre tipurile câmpurilor din `union` și poți scoate valorile așa.

În exemplul ăsta, vedem că `union`-ul are în el `int`-uri și `float`-uri. Și
luăm pointeri către `union`, dar le facem cast la tipurile `int*` și
`float*` (cast-ul reduce la tăcere avertismentele compilatorului). Și apoi,
dacă îi dereferențiem, vedem că au valorile pe care le-am stocat direct în
`union`.

```c numbers
#include <stdio.h>

union foo {
    int a, b, c, d, e, f;
    float g, h;
    char i, j, k, l;
};

int main(void)
{
    union foo x;

    int *foo_int_p = (int *)&x;
    float *foo_float_p = (float *)&x;

    x.a = 12;
    printf("%d\n", x.a);           // 12
    printf("%d\n", *foo_int_p);    // 12, again

    x.g = 3.141592;
    printf("%f\n", x.g);           // 3.141592
    printf("%f\n", *foo_float_p);  // 3.141592, again
}
```

E adevărat și invers. Dacă avem un pointer către un tip din interiorul
`union`-ului, îi putem face cast la un pointer către `union` și putem accesa
membrii lui.

```c
union foo x;
int *foo_int_p = (int *)&x;             // Pointer to int field
union foo *p = (union foo *)foo_int_p;  // Back to pointer to union

p->a = 12;  // This line the same as...
x.a = 12;   // this one.
```

Toate astea doar îți arată că, pe dedesubt, toate valorile dintr-un `union`
încep în același loc din memorie, și că ăsta e același loc cu cel unde se
află întregul `union`.

### 20.9.3 Secvențe inițiale comune în uniuni {#2093-common-initial-sequences-in-unions}

Dacă ai un `union` de `struct`-uri și toate `struct`-urile astea încep cu o
*secvență inițială comună*, e valid să accesezi membrii acelei secvențe din
oricare dintre membrii `union`-ului.

Poftim?

Iată două `struct`-uri cu o secvență inițială comună:

```c
struct a {
    int x;     //
    float y;   // Common initial sequence

    char *p;
};

struct b {
    int x;     //
    float y;   // Common initial sequence

    double *p;
    short z;
};
```

O vezi? E faptul că încep cu `int` urmat de `float` – asta e secvența
inițială comună. Membrii din secvența `struct`-urilor trebuie să fie de
tipuri compatibile. Și vedem asta la `x` și `y`, care sunt `int` și,
respectiv, `float`.

Acum hai să construim o uniune din ele:

```c
union foo {
    struct a sa;
    struct b sb;
};
```

Ce ne spune regula asta e că avem garanția că membrii secvențelor inițiale
comune sunt interschimbabili în cod. Adică:

- `f.sa.x` e același lucru cu `f.sb.x`.

și

- `f.sa.y` e același lucru cu `f.sb.y`.

Fiindcă și câmpul `x`, și câmpul `y` sunt în secvența inițială comună.

În plus, numele membrilor din secvența inițială comună nu contează – tot ce
contează e ca tipurile să fie aceleași.

Pe scurt, asta ne dă un mod sigur de a adăuga niște informații comune între
`struct`-urile din `union`. Cel mai bun exemplu e probabil folosirea unui
câmp care să arate tipul `struct`-ului care e „în uz” la momentul ăla, din
toate `struct`-urile din `union`.

Adică, dacă n-am avea voie să facem asta și am da `union`-ul vreunei
funcții, de unde ar ști funcția aia care membru al `union`-ului e cel la
care ar trebui să se uite?

Uită-te la `struct`-urile astea. Observă secvența inițială comună:

```c numbers
#include <stdio.h>

struct common {
    int type;   // common initial sequence
};

struct antelope {
    int type;   // common initial sequence

    int loudness;
};

struct octopus {
    int type;   // common initial sequence

    int sea_creature;
    float intelligence;
};
```

Acum hai să le aruncăm într-un `union`:

```c numbers=20
union animal {
    struct common common;
    struct antelope antelope;
    struct octopus octopus;
};
```

Și, te rog, îngăduie-mi aceste două `#define`-uri pentru demonstrație:

```c numbers=26
#define ANTELOPE 1
#define OCTOPUS  2
```

Până acum nu s-a întâmplat nimic special aici. Pare că câmpul `type` e
complet inutil.

Dar acum hai să facem o funcție generică ce afișează un `union animal`.
Trebuie să poată cumva să-și dea seama dacă se uită la un
`struct antelope` sau la un `struct octopus`.

Datorită magiei secvențelor inițiale comune, poate căuta tipul animalului
în oricare dintre locurile astea, pentru un anumit `union animal x`:

```c
int type = x.common.type;    // or...
int type = x.antelope.type;  // or...
int type = x.octopus.type;
```

Toate se referă la aceeași valoare din memorie.

Și, cum probabil ai ghicit, `struct common` e acolo ca să se poată uita codul la tip
în mod agnostic, fără să pomenească un animal anume.

Hai să ne uităm la codul care afișează un `union animal`:

```c numbers=29
void print_animal(union animal *x)
{
    switch (x->common.type) {
        case ANTELOPE:
            printf("Antelope: loudness=%d\n", x->antelope.loudness);
            break;

        case OCTOPUS:
            printf("Octopus : sea_creature=%d\n", x->octopus.sea_creature);
            printf("          intelligence=%f\n", x->octopus.intelligence);
            break;
        
        default:
            printf("Unknown animal type\n");
    }

}

int main(void)
{
    union animal a = {.antelope.type=ANTELOPE, .antelope.loudness=12};
    union animal b = {.octopus.type=OCTOPUS, .octopus.sea_creature=1,
                                       .octopus.intelligence=12.8};

    print_animal(&a);
    print_animal(&b);
}
```

Vezi cum pe linia 29 dăm doar `union`-ul – n-avem idee ce `struct` de
animal e folosit în el.

Dar e în regulă! Fiindcă pe linia 31 verificăm tipul ca să vedem dacă e o
antilopă sau o caracatiță. Și apoi ne putem uita în `struct`-ul potrivit ca
să luăm membrii.

Se poate obține categoric același efect folosind doar `struct`-uri, dar o
poți face așa dacă vrei să economisești memorie cum face un `union`.

## 20.10 Uniuni și struct-uri fără nume {#2010-unions-and-unnamed-structs}

Știi cum poți avea un `struct` fără nume, așa:

```c
struct {
    int x, y;
} s;
```

Asta definește o variabilă `s` de tip `struct` anonim (fiindcă `struct`-ul
n-are etichetă de nume), cu membrii `x` și `y`.

Deci lucruri ca astea sunt valide:

```c
s.x = 34;
s.y = 90;

printf("%d %d\n", s.x, s.y);
```

Se pare că poți pune `struct`-urile astea fără nume în `union`-uri exact cum
te-ai aștepta:

```c
union foo {
    struct {       // unnamed!
        int x, y;
    } a;

    struct {       // unnamed!
        int z, w;
    } b;
};
```

Și apoi le accesezi ca de obicei:

```c
union foo f;

f.a.x = 1;
f.a.y = 2;
f.b.z = 3;
f.b.w = 4;
```

Nicio problemă!

## 20.11 Cum dai și returnezi `struct`-uri și `union`-uri {#2011-passing-and-returning-structs-and-unions}

Poți da unei funcții un `struct` sau un `union` prin valoare (spre deosebire
de un pointer către el) – se va face o copie a obiectului în parametru, ca
printr-o atribuire, ca de obicei.

Poți și să returnezi un `struct` sau un `union` dintr-o funcție, iar el e
dat înapoi tot prin valoare.

```c numbers
#include <stdio.h>

struct foo {
    int x, y;
};

struct foo f(void)
{
    return (struct foo){.x=34, .y=90};
}

int main(void)
{
    struct foo a = f();  // Copy is made

    printf("%d %d\n", a.x, a.y);
}
```

Fapt amuzant: dacă faci asta, poți folosi operatorul `.` direct pe apelul de
funcție:

```c numbers=16
    printf("%d %d\n", f().x, f().y);
```

(Desigur, exemplul ăsta apelează funcția de două ori, ineficient.)

Și același lucru e valabil când returnezi pointeri către `struct`-uri și
`union`-uri – doar ai grijă să folosești în cazul ăsta operatorul săgeată
`->`.

[^1]: Tehnic vorbind, spunem că are un *tip incomplet*.

[^2]: Deși unele compilatoare au opțiuni care să forțeze asta – caută
    `__attribute__((packed))` ca să vezi cum se face asta cu GCC.

[^3]: Apropo, `super` nu e un cuvânt cheie. Doar fur niște terminologie din
    OOP.

[^4]: Presupunând `char`-uri de 8 biți, adică `CHAR_BIT == 8`.

[^5]: <https://en.wikipedia.org/wiki/Type_punning>
