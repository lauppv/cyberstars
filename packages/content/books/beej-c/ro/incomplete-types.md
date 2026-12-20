# 35 Tipuri incomplete {#35-incomplete-types}

S-ar putea să te surprindă să afli că asta se compilează fără erori:

```c
extern int a[];

int main(void)
{
    struct foo *x;
    union bar *y;
    enum baz *z;
}
```

N-am dat niciodată o mărime pentru `a`. Și avem pointeri către `struct`-urile
`foo`, `bar` și `baz`, care par să nu fie declarate nicăieri.

Iar singurele avertismente pe care le primesc sunt că `x`, `y` și `z` nu
sunt folosite.

Astea sunt exemple de *tipuri incomplete*.

Un tip incomplet e un tip a cărui mărime (adică mărimea pe care ai primi-o
de la `sizeof`) nu e cunoscută. Un alt fel de a te gândi la el e ca la un tip
pe care n-ai terminat încă să-l declari.

Poți avea un pointer către un tip incomplet, dar nu-l poți dereferenția și
nu poți face aritmetică cu pointeri pe el. Și nu-i poți face `sizeof`.

Deci ce poți face cu el?

## 35.1 Caz de utilizare: structuri autoreferențiale {#351-use-case-self-referential-structures}

Eu știu doar de un singur caz real de utilizare: referințele anticipate
(forward references) către `struct`-uri sau `union`-uri, cu structuri
autoreferențiale sau interdependente. (O să folosesc `struct` în restul
exemplelor, dar toate se aplică la fel de bine și la `union`-uri.)

Hai să facem întâi exemplul clasic.

Dar înainte s-o fac, să știi asta! Când declari un `struct`, `struct`-ul e
incomplet până se ajunge la acolada de închidere!

```c
struct antelope {              // struct antelope is incomplete here
    int leg_count;             // Still incomplete
    float stomach_fullness;    // Still incomplete
    float top_speed;           // Still incomplete
    char *nickname;            // Still incomplete
};                             // NOW it's complete.
```

Și ce-i cu asta? Pare destul de logic.

Dar dacă facem o listă înlănțuită? Fiecare nod al listei înlănțuite trebuie
să aibă o referință către un alt nod. Dar cum putem crea o referință către
un alt nod dacă n-am terminat nici măcar să declarăm nodul?

Faptul că C permite tipurile incomplete face asta posibil. Nu putem declara
un nod, dar *putem* declara un pointer către unul, chiar dacă e incomplet!

```c
struct node {
    int val;
    struct node *next;  // struct node is incomplete, but that's OK!
};
```

Chiar dacă `struct node` e incomplet pe linia 3, tot putem declara un
pointer către unul[^1].

Putem face același lucru dacă avem două `struct`-uri diferite care se
referă unul la altul:

```c
struct a {
    struct b *x;  // Refers to a `struct b`
};

struct b {
    struct a *x;  // Refers to a `struct a`
};
```

N-am putea face niciodată perechea asta de structuri fără regulile relaxate
pentru tipurile incomplete.

## 35.2 Mesaje de eroare despre tipuri incomplete {#352-incomplete-type-error-messages}

Primești erori ca astea?

```text
invalid application of ‘sizeof’ to incomplete type

invalid use of undefined type

dereferencing pointer to incomplete type
```

Vinovatul cel mai probabil: probabil ai uitat să faci `#include` la fișierul
header care declară tipul.

## 35.3 Alte tipuri incomplete {#353-other-incomplete-types}

Dacă declari un `struct` sau un `union` fără corp, obții un tip incomplet,
de exemplu `struct foo;`.

`enums` sunt incomplete până la acolada de închidere.

`void` e un tip incomplet.

Array-urile declarate `extern` fără mărime sunt incomplete, de exemplu:

```c
extern int a[];
```

Dacă e un array non-`extern` fără mărime, urmat de o inițializare, e
incomplet până la acolada de închidere a inițializării.

## 35.4 Caz de utilizare: array-uri în fișierele header {#354-use-case-arrays-in-header-files}

Poate fi util să declari tipuri de array incomplete în fișierele header. În
cazurile astea, spațiul de stocare propriu-zis (unde e declarat array-ul
complet) ar trebui să fie într-un singur fișier `.c`. Dacă îl pui în
fișierul `.h`, va fi duplicat de fiecare dată când e inclus fișierul header.

Deci ce poți face e un fișier header cu un tip incomplet care se referă la
array, cam așa:

```c numbers
// File: bar.h

#ifndef BAR_H
#define BAR_H

extern int my_array[];  // Incomplete type

#endif
```

Iar apoi, în fișierul `.c`, definești efectiv array-ul:

```c numbers
// File: bar.c

int my_array[1024];     // Complete type!
```

Apoi poți include header-ul din câte locuri vrei, și fiecare dintre locurile
astea se va referi la același `my_array` de dedesubt.

```c numbers
// File: foo.c

#include <stdio.h>
#include "bar.h"    // includes the incomplete type for my_array

int main(void)
{
    my_array[0] = 10;

    printf("%d\n", my_array[0]);
}
```

Când compilezi mai multe fișiere, nu uita să-i dai compilatorului toate
fișierele `.c`, dar nu și fișierele `.h`, de exemplu:

```shell
gcc -o foo foo.c bar.c
```

## 35.5 Cum completezi tipurile incomplete {#355-completing-incomplete-types}

Dacă ai un tip incomplet, îl poți completa definind `struct`-ul, `union`-ul,
`enum`-ul sau array-ul complet în același domeniu de vizibilitate.

```c
struct foo;        // incomplete type

struct foo *p;     // pointer, no problem

// struct foo f;   // Error: incomplete type!

struct foo {
    int x, y, z;
};                 // Now the struct foo is complete!

struct foo f;      // Success!
```

Reține că, deși `void` e un tip incomplet, nu există niciun mod de a-l
completa. Nu că s-ar gândi cineva vreodată să facă chestia asta ciudată. Dar
asta explică de ce poți face asta:

```c
void *p;             // OK: pointer to incomplete type
```

dar nu și vreuna dintre astea:

```c
void v;              // Error: declare variable of incomplete type

printf("%d\n", *p);  // Error: dereference incomplete type
```

Cu cât știi mai multe…

[^1]: Merge pentru că în C pointerii au aceeași mărime indiferent de tipul
    datelor către care arată. Deci compilatorul nu are nevoie să știe mărimea
    lui `struct node` în punctul ăsta; are nevoie doar să știe mărimea unui
    pointer.
