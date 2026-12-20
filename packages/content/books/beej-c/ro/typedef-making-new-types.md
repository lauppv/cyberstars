# 10 `typedef`: cum faci tipuri noi {#10-typedef-making-new-types}

Ei bine, nu chiar faci tipuri *noi*, ci mai degrabă dai nume noi unor tipuri
care există deja. La prima vedere sună cam inutil, dar chiar ne putem folosi de
asta ca să ne facem codul mai curat.

## 10.1 `typedef` în teorie {#101-typedef-in-theory}

În principiu, iei un tip existent și îi faci un alias (un alt nume) cu
`typedef`.

Așa:

```c
typedef int antelope;  // Make "antelope" an alias for "int"

antelope x = 10;       // Type "antelope" is the same as type "int"
```

Poți face asta cu orice tip existent. Poți face chiar mai multe tipuri deodată,
cu o listă separată prin virgule:

```c
typedef int antelope, bagel, mushroom;  // These are all "int"
```

Chiar util, nu? Că poți scrie `mushroom` în loc de `int`? Probabil ești *super
entuziasmat* de funcționalitatea asta!

Bine, domnule profesor Sarcasm – ajungem imediat la niște folosiri mai obișnuite
ale ei.

### 10.1.1 Domeniul de vizibilitate {#1011-scoping}

`typedef` respectă [regulile obișnuite ale domeniului de vizibilitate](scope.md).

Din motivul ăsta, e destul de des întâlnit să găsești `typedef` în domeniul de
vizibilitate al fișierului („global”), ca toate funcțiile să poată folosi
tipurile noi după bunul plac.

## 10.2 `typedef` în practică {#102-typedef-in-practice}

Deci să redenumești `int` în altceva nu e chiar așa palpitant. Hai să vedem unde
apare de obicei `typedef`.

### 10.2.1 `typedef` și `struct`-uri {#1021-typedef-and-structs}

Uneori unui `struct` i se dă cu `typedef` un nume nou, ca să nu trebuiască să
scrii cuvântul `struct` iar și iar.

```c
struct animal {
    char *name;
    int leg_count, speed;
};

//  original name      new name
//            |         |
//            v         v
//      |-----------| |----|
typedef struct animal animal;

struct animal y;  // This works
animal z;         // This also works because "animal" is an alias
```

Personal, nu mă dau în vânt după practica asta. Îmi place claritatea pe care o
are codul când adaugi cuvântul `struct` la tip; programatorii știu ce primesc.
Dar e foarte des întâlnită, așa că o includ aici.

Acum vreau să iau exact același exemplu, într-o formă pe care s-ar putea să o
vezi des. Vom pune `struct animal` *în* `typedef`. Poți să le îmbini pe toate
așa:

```c
//  original name
//            |
//            v
//      |-----------|
typedef struct animal {
    char *name;
    int leg_count, speed;
} animal;                         // <-- new name

struct animal y;  // This works
animal z;         // This also works because "animal" is an alias
```

E exact la fel ca exemplul anterior, doar mai concis.

Dar asta nu e tot! Mai există o scurtătură des întâlnită pe care s-ar putea să o
vezi în cod, folosind ceea ce se numesc *structuri anonime*[^1]. Se pare că de
fapt nu trebuie să dai un nume structurii în diverse locuri, iar cu `typedef`
e unul dintre ele.

Hai să facem același exemplu cu o structură anonimă:

```c
//  Anonymous struct! It has no name!
//         |
//         v
//      |----|
typedef struct {
    char *name;
    int leg_count, speed;
} animal;                         // <-- new name

//struct animal y;  // ERROR: this no longer works--no such struct!
animal z;           // This works because "animal" is an alias
```

Ca alt exemplu, am putea găsi ceva de genul ăsta:

```c
typedef struct {
    int x, y;
} point;

point p = {.x=20, .y=40};

printf("%d, %d\n", p.x, p.y);  // 20, 40
```

### 10.2.2 `typedef` și alte tipuri {#1022-typedef-and-other-types}

Nu e ca și cum folosirea lui `typedef` cu un tip simplu ca `int` ar fi complet
inutilă… te ajută să abstractizezi tipurile, ca să fie mai ușor să le schimbi
mai târziu.

De exemplu, dacă ai `float` peste tot în codul tău, în 100 de gazilioane de
locuri, o să fie dureros să le schimbi pe toate în `double` dacă descoperi mai
târziu că trebuie să faci asta dintr-un motiv sau altul.

Dar dacă te-ai pregătit puțin cu:

```c
typedef float app_float;

// and

app_float f1, f2, f3;
```

Atunci, dacă mai târziu vrei să treci la alt tip, cum ar fi `long double`,
trebuie doar să schimbi `typedef`-ul:

```c
//        voila!
//      |---------|
typedef long double app_float;

// and no need to change this line:

app_float f1, f2, f3;  // Now these are all long doubles
```

### 10.2.3 `typedef` și pointeri {#1023-typedef-and-pointers}

Poți face un tip care e pointer.

```c
typedef int *intptr;

int a = 10;
intptr x = &a;  // "intptr" is type "int*"
```

Chiar nu-mi place practica asta. Ascunde faptul că `x` e de tip pointer, pentru
că nu vezi niciun `*` în declarație.

După umila mea părere, e mai bine să arăți explicit că declari un tip pointer,
ca ceilalți programatori să vadă clar asta și să nu creadă din greșeală că `x`
are un tip care nu e pointer.

Dar la ultima numărătoare, să zicem, 832.007 oameni aveau altă părere.

### 10.2.4 `typedef` și literele mari {#1024-typedef-and-capitalization}

Am văzut tot felul de feluri de a folosi literele mari la `typedef`.

```c
typedef struct {
    int x, y;
} my_point;          // lower snake case

typedef struct {
    int x, y;
} MyPoint;          // CamelCase

typedef struct {
    int x, y;
} Mypoint;          // Leading uppercase

typedef struct {
    int x, y;
} MY_POINT;          // UPPER SNAKE CASE
```

Specificația C11 nu impune un fel sau altul și dă exemple scrise doar cu litere
mari și doar cu litere mici.

K&R2 folosește în principal prima literă mare, dar dă și câteva exemple cu
litere mari și în snake case (cu `_t`).

Dacă folosești un ghid de stil, ține-te de el. Dacă nu, ia unul și ține-te de
el.

## 10.3 Array-uri și `typedef` {#103-arrays-and-typedef}

Sintaxa e un pic ciudată și, din experiența mea, rar vezi asta, dar poți face
cu `typedef` un array cu un anumit număr de elemente.

```c
// Make type five_ints an array of 5 ints
typedef int five_ints[5];

five_ints x = {11, 22, 33, 44, 55};
```

Nu-mi place, pentru că ascunde faptul că variabila e un array, dar se poate face.

[^1]: Vom vorbi mai mult despre ele mai târziu.
