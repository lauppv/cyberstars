# 11 Pointeri II: aritmetică {#11-pointers-ii-arithmetic}

E timpul să intrăm mai adânc în subiect, cu o serie de teme noi despre pointeri!
Dacă nu ești la zi cu pointerii, [aruncă o privire la prima secțiune din ghid
despre subiect](pointers.md).

## 11.1 Aritmetica pointerilor {#111-pointer-arithmetic}

Se pare că poți face calcule cu pointerii, mai ales adunări și scăderi.

Dar ce înseamnă asta?

Pe scurt, dacă ai un pointer către un tip, când aduni unu la pointer treci la
următorul element de acel tip, aflat imediat după el în memorie.

E **important** să ții minte că, atunci când mutăm pointerii de colo-colo și ne
uităm în diferite locuri din memorie, trebuie să ne asigurăm că arătăm mereu
către un loc valid din memorie înainte să dereferențiem. Dacă am rătăcit pe
câmpii și încercăm să vedem ce e acolo, comportamentul e nedefinit, iar de obicei
programul crapă.

E un pic o problemă de tipul oul sau găina cu [Echivalența array/pointer, de mai
jos](#112-arraypointer-equivalence), dar o să încercăm totuși.

### 11.1.1 Cum aduni la pointeri {#1111-adding-to-pointers}

Mai întâi, hai să luăm un array de numere.

```c
int a[5] = {11, 22, 33, 44, 55};
```

Apoi hai să luăm un pointer către primul element din array:

```c
int a[5] = {11, 22, 33, 44, 55};

int *p = &a[0];  // Or "int *p = a;" works just as well
```

Apoi hai să afișăm valoarea de acolo, dereferențiind pointerul:

```c
printf("%d\n", *p);  // Prints 11
```

Acum hai să folosim aritmetica pointerilor ca să afișăm următorul element din
array, cel de la indexul 1:

```c
printf("%d\n", *(p + 1));  // Prints 22!!
```

Ce s-a întâmplat acolo? C știe că `p` e un pointer către un `int`. Deci știe
`sizeof` pentru un `int`[^1] și știe să sară atâția bytes ca să ajungă la
următorul `int` de după primul!

De fapt, exemplul de dinainte ar putea fi scris în aceste două moduri
echivalente:

```c
printf("%d\n", *p);        // Prints 11
printf("%d\n", *(p + 0));  // Prints 11
```

pentru că dacă aduni `0` la un pointer obții același pointer.

Hai să ne gândim la ce rezultă de aici. Putem parcurge elementele unui array în
felul ăsta, în loc să folosim un array:

```c
int a[5] = {11, 22, 33, 44, 55};

int *p = &a[0];  // Or "int *p = a;" works just as well

for (int i = 0; i < 5; i++) {
    printf("%d\n", *(p + i));  // Same as p[i]!
}
```

Și asta merge la fel ca și cum am fi folosit notația de array! Uaaau! Ne
apropiem de chestia aia cu echivalența array/pointer! Mai multe despre asta mai
încolo, în capitolul ăsta.

Dar ce se întâmplă de fapt aici? Cum funcționează?

Îți amintești de la început că memoria e ca un array mare, în care la fiecare
index al array-ului e păstrat un byte?

Iar indexul în memorie are câteva nume:

- Index în memorie
- Locație
- Adresă
- *Pointer!*

Deci un pointer e un index în memorie, undeva.

Ca exemplu luat la întâmplare, să zicem că numărul 3490 a fost păstrat la
adresa („indexul”) 23.237.489.202. Dacă avem un pointer `int` către acel 3490,
valoarea pointerului e 23.237.489.202… pentru că pointerul este adresa din
memorie. Cuvinte diferite pentru același lucru.

Și acum să zicem că avem un alt număr, 4096, păstrat imediat după 3490, la
adresa 23.237.489.210 (cu 8 mai mult decât 3490, pentru că fiecare `int` din
exemplul ăsta are 8 bytes).

Dacă adunăm `1` la pointerul ăla, el sare de fapt înainte cu `sizeof(int)` bytes,
la următorul `int`. Știe să sară atât de departe pentru că e un pointer `int`.
Dacă ar fi un pointer `float`, ar sări `sizeof(float)` bytes înainte, ca să
ajungă la următorul float!

Deci te poți uita la următorul `int` adunând `1` la pointer, la cel de după el
adunând `2` la pointer și așa mai departe.

### 11.1.2 Cum modifici pointeri {#1112-changing-pointers}

Am văzut în secțiunea anterioară cum putem aduna un întreg la un pointer. De
data asta, hai să *modificăm pointerul însuși*.

Poți pur și simplu să aduni (sau să scazi) valori întregi direct la (sau din)
orice pointer!

Hai să refacem exemplul ăla, doar cu câteva schimbări. Mai întâi, o să adaug un
`999` la sfârșitul numerelor noastre, care să servească drept valoare santinelă.
Asta ne va spune unde e sfârșitul datelor.

```c
int a[] = {11, 22, 33, 44, 55, 999};  // Add 999 here as a sentinel

int *p = &a[0];  // p points to the 11
```

Și avem și `p`, care arată către elementul de la indexul `0` din `a`, adică
`11`, la fel ca înainte.

Acum – hai să începem să *incrementăm* `p`, ca să arate către elementele
următoare ale array-ului. Vom face asta până când `p` arată către `999`; adică
o vom face până când `*p == 999`:

```c
while (*p != 999) {       // While the thing p points to isn't 999
    printf("%d\n", *p);   // Print it
    p++;                  // Move p to point to the next int!
}
```

Destul de nebunesc, nu?

Când îl rulăm, la început `p` arată către `11`. Apoi incrementăm `p` și arată
către `22`, apoi iar, și arată către `33`. Și așa mai departe, până când arată
către `999` și ne oprim.

### 11.1.3 Cum scazi pointeri {#1113-subtracting-pointers}

Poți și să scazi o valoare dintr-un pointer, ca să ajungi la o adresă de dinainte,
la fel cum adunam la ei mai devreme.

Dar putem și să scădem doi pointeri ca să aflăm diferența dintre ei, de exemplu
putem calcula câte `int`-uri sunt între doi `int*`. Șmecheria e că asta merge
doar în interiorul unui singur array[^2] – dacă pointerii arată către orice
altceva, ai comportament nedefinit.

Îți amintești că string-urile sunt `char*` în C? Hai să vedem dacă putem folosi
asta ca să scriem încă o variantă de `strlen()`, care calculează lungimea unui
string folosind scăderea pointerilor.

Ideea e că, dacă avem un pointer către începutul string-ului, putem găsi un
pointer către sfârșitul string-ului căutând înainte caracterul `NUL`.

Și dacă avem un pointer către începutul string-ului și am calculat pointerul
către sfârșitul string-ului, putem pur și simplu să scădem cei doi pointeri ca
să obținem lungimea!

```c numbers
#include <stdio.h>

int my_strlen(char *s)
{
    // Start scanning from the beginning of the string
    char *p = s;

    // Scan until we find the NUL character
    while (*p != '\0')
        p++;

    // Return the difference in pointers
    return p - s;
}

int main(void)
{
    printf("%d\n", my_strlen("Hello, world!"));  // Prints "13"
}
```

Ține minte că poți folosi scăderea pointerilor doar între doi pointeri care
arată către același array!

## 11.2 Echivalența array/pointer {#112-arraypointer-equivalence}

În sfârșit suntem gata să vorbim despre asta! Am văzut o grămadă de exemple în
care am amestecat notația de array, dar hai să dăm *formula fundamentală a
echivalenței array/pointer*:

```c
a[b] == *(a + b)
```

Studiază asta! Cele două sunt echivalente și pot fi folosite una în locul
celeilalte!

Am simplificat un pic prea mult, pentru că în exemplul meu de mai sus `a` și `b`
pot fi amândouă expresii, și s-ar putea să vrem niște paranteze în plus, ca să
impunem ordinea operațiilor în caz că expresiile sunt complexe.

Specificația e precisă, ca întotdeauna, și declară (în C11 §6.5.2.1¶2):

> `E1[E2]` este identic cu `(*((E1)+(E2)))`

dar asta e un pic mai greu de priceput. Doar ai grijă să pui paranteze dacă
expresiile sunt complicate, ca toate calculele să se facă în ordinea corectă.

Asta înseamnă că putem *decide* dacă folosim notația de array sau de pointer
pentru orice array sau pointer (presupunând că arată către un element al unui
array).

Hai să folosim un array și un pointer, atât cu notația de array, cât și cu cea
de pointer:

```c numbers
#include <stdio.h>

int main(void)
{
    int a[] = {11, 22, 33, 44, 55};

    int *p = a;  // p points to the first element of a, 11

    // Print all elements of the array a variety of ways:

    for (int i = 0; i < 5; i++)
        printf("%d\n", a[i]);      // Array notation with a

    for (int i = 0; i < 5; i++)
        printf("%d\n", p[i]);      // Array notation with p

    for (int i = 0; i < 5; i++)
        printf("%d\n", *(a + i));  // Pointer notation with a

    for (int i = 0; i < 5; i++)
        printf("%d\n", *(p + i));  // Pointer notation with p

    for (int i = 0; i < 5; i++)
        printf("%d\n", *(p++));    // Moving pointer p
        //printf("%d\n", *(a++));    // Moving array variable a--ERROR!
}
```

Deci vezi că, în general, dacă ai o variabilă array, poți folosi notația de
pointer sau de array ca să accesezi elementele. La fel și cu o variabilă
pointer.

Singura mare diferență e că poți *modifica* un pointer ca să arate către altă
adresă, dar nu poți face asta cu o variabilă array. Cu alte cuvinte, nu poți
atribui deloc o valoare unei variabile array – doar elementelor individuale ale
acelui array.

Dacă chiar vrei să copiezi un array în altul, trebuie să folosești o funcție ca
`memcpy()` (sau o buclă) ca să faci asta.

### 11.2.1 Echivalența array/pointer la apelurile de funcții {#1121-arraypointer-equivalence-in-function-calls}

Aici o să întâlnești conceptul ăsta cel mai des, cu siguranță.

Dacă ai o funcție care primește un argument pointer, de exemplu:

```c
int my_strlen(char *s)
```

asta înseamnă că îi poți da funcției ăsteia fie un array, fie un pointer, și o
să meargă!

```c
char s[] = "Antelopes";
char *t = "Wombats";

printf("%d\n", my_strlen(s));  // Works!
printf("%d\n", my_strlen(t));  // Works, too!
```

Și tot de-asta sunt echivalente aceste două semnături de funcții:

```c
int my_strlen(char *s)    // Works!
int my_strlen(char s[])   // Works, too!
```

## 11.3 Pointeri `void` {#113-void-pointers}

Ai văzut deja cuvântul cheie `void` folosit la funcții, unde arată că nu există
parametri sau valoare returnată, dar asta e cu totul altă mâncare de pește, fără
legătură cu aia.

Un `void*` e cu siguranță un pointer către un *lucru* care există. Dar partea
`void` din el arată că nu știm *tipul* lucrului. Și uneori, crezi sau nu, asta
e foarte util. Ne permite să scriem cod care e un pic mai independent de tip,
ceea ce e o flexibilitate plăcută într-un limbaj cu tipuri ca C.

Există în principiu două cazuri de folosire pentru asta – hai să ne uităm la ele
și să vedem dacă reușim să le demistificăm un pic.

1.  O funcție urmează să lucreze cu ceva byte cu byte. De exemplu, `memcpy()`
    copiază bytes de memorie de la un pointer la altul, dar pointerii ăia pot
    arăta către orice tip. `memcpy()` profită de faptul că, dacă parcurgi
    `char*`-uri, parcurgi bytes-ii unui obiect indiferent de tipul obiectului.
    Mai multe despre asta în subsecțiunea [Valori pe mai mulți
    bytes](pointers-iii-pointers-to-pointers-and-more.md#232-multibyte-values).

2.  O altă funcție apelează o funcție pe care i-ai dat-o (un callback) și îți
    dă date. Tu știi tipul datelor, dar funcția care te apelează nu-l știe. Așa
    că îți dă `void*`-uri – pentru că nu știe tipul – iar tu le convertești în
    tipul de care ai nevoie. Funcțiile
    [`qsort()`](https://beej.us/guide/bgclr/html/split/stdlib.html#man-qsort)[^3]
    și
    [`bsearch()`](https://beej.us/guide/bgclr/html/split/stdlib.html#man-bsearch)[^4]
    din biblioteca standard folosesc tehnica asta.

Hai să ne uităm la un exemplu, funcția `memcpy()` din biblioteca standard:

```c
void *memcpy(void *s1, void *s2, size_t n);
```

Funcția asta copiază `n` bytes de memorie, începând de la adresa `s2`, în
memoria care începe la adresa `s1`.

Dar uite! `s1` și `s2` sunt `void*`-uri! De ce? Ce înseamnă asta? Hai să mai
luăm niște exemple ca să vedem.

De exemplu, am putea copia un string cu `memcpy()` (deși `strcpy()` e mai
potrivită pentru string-uri):

```c numbers
#include <stdio.h>
#include <string.h>

int main(void)
{
    char s[] = "Goats!";
    char t[100];

    memcpy(t, s, 7);  // Copy 7 bytes--including the NUL terminator!

    printf("%s\n", t);  // "Goats!"
}
```

Sau putem copia niște `int`-uri:

```c numbers
#include <stdio.h>
#include <string.h>

int main(void)
{
    int a[] = {11, 22, 33};
    int b[3];

    memcpy(b, a, 3 * sizeof(int));  // Copy 3 ints of data

    printf("%d\n", b[1]);  // 22
}
```

Ăsta e un pic mai ciudat – vezi ce am făcut acolo cu `memcpy()`? Am copiat
datele din `a` în `b`, dar a trebuit să spunem câți *bytes* să copieze, iar un
`int` are mai mult de un byte.

Bine, atunci – câți bytes ocupă un `int`? Răspuns: depinde de sistem. Dar putem
afla câți bytes ocupă orice tip cu operatorul `sizeof`.

Deci iată răspunsul: un `int` are nevoie de `sizeof(int)` bytes de memorie ca să
fie păstrat.

Iar dacă avem 3 în array-ul nostru, cum am avut în exemplul ăla, tot spațiul
folosit pentru cele 3 `int`-uri trebuie să fie `3 * sizeof(int)`.

(În exemplul cu string-ul, de mai devreme, ar fi fost mai corect din punct de
vedere tehnic să copiem `7 * sizeof(char)` bytes. Dar `char`-urile au mereu un
byte, prin definiție, așa că totul se reduce la `7 * 1`.)

Am putea chiar să copiem un `float` sau un `struct` cu `memcpy()`! (Deși asta e
un abuz – pentru asta ar trebui să folosim pur și simplu `=`):

```c
struct antelope my_antelope;
struct antelope my_clone_antelope;

// ...

memcpy(&my_clone_antelope, &my_antelope, sizeof my_antelope);
```

Uite cât de versatilă e `memcpy()`! Dacă ai un pointer către o sursă și un
pointer către o destinație și știi câți bytes vrei să copiezi, poți copia
*orice tip de date*.

Imaginează-ți dacă n-am avea `void*`. Ar trebui să scriem funcții `memcpy()`
specializate pentru fiecare tip:

```c
memcpy_int(int *a, int *b, int count);
memcpy_float(float *a, float *b, int count);
memcpy_double(double *a, double *b, int count);
memcpy_char(char *a, char *b, int count);
memcpy_unsigned_char(unsigned char *a, unsigned char *b, int count);

// etc... blech!
```

E mult mai bine să folosim pur și simplu `void*` și să avem o singură funcție
care le face pe toate.

Asta e puterea lui `void*`. Poți scrie o funcție căreia nu-i pasă de tipul
variabilei și care tot poate face lucruri cu ea.

Dar o putere mare vine cu o responsabilitate mare. Poate nu *chiar așa* de mare
în cazul ăsta, dar există niște limite.

1.  Nu poți face aritmetică de pointeri pe un `void*`.
2.  Nu poți dereferenția un `void*`.
3.  Nu poți folosi operatorul săgeată pe un `void*`, pentru că și el e o
    dereferențiere.
4.  Nu poți folosi notația de array pe un `void*`, pentru că și ea e tot o
    dereferențiere[^5].

Și dacă te gândești, regulile astea au sens. Toate operațiile astea se bazează
pe faptul că știm `sizeof` pentru tipul datelor către care se arată, iar cu
`void*` nu știm dimensiunea datelor către care se arată – ar putea fi orice!

Dar stai – dacă nu poți dereferenția un `void*`, la ce-ți poate folosi vreodată?

Ca în cazul lui `memcpy()`, te ajută să scrii funcții generice, care pot lucra
cu mai multe tipuri de date. Dar secretul e că, în adâncul lor, *convertești
`void*`-ul în alt tip înainte să-l folosești*!

Iar conversia e ușoară: poți pur și simplu să-l atribui unei variabile de tipul
dorit[^6].

```c
char a = 'X';  // A single char

void *p = &a;  // p points to the 'X'
char *q = p;   // q also points to the 'X'

printf("%c\n", *p);  // ERROR--cannot dereference void*!
printf("%c\n", *q);  // Prints "X"
```

Hai să ne scriem propria `memcpy()` ca să încercăm asta. Putem copia bytes
(`char`-uri) și știm numărul de bytes, pentru că ni-l dă cel care apelează.

```c
void *my_memcpy(void *dest, void *src, int byte_count)
{
    // Convert void*s to char*s
    char *s = src, *d = dest;

    // Now that we have char*s, we can dereference and copy them
    while (byte_count--) {
        *d++ = *s++;
    }

    // Most of these functions return the destination, just in case
    // that's useful to the caller.
    return dest;
}
```

Chiar acolo, la început, copiem `void*`-urile în `char*`-uri, ca să le putem
folosi ca `char*`-uri. E atât de simplu.

Apoi niște distracție într-o buclă while, în care decrementăm `byte_count` până
devine fals (`0`). Ține minte că, la post-decrementare, valoarea expresiei e
calculată (ca s-o folosească `while`) și *apoi* variabila e decrementată.

Și niște distracție la copiere, unde atribuim `*d = *s` ca să copiem byte-ul,
dar o facem cu post-incrementare, ca atât `d`, cât și `s` să treacă la byte-ul
următor după ce se face atribuirea.

În sfârșit, majoritatea funcțiilor pentru memorie și string-uri returnează o
copie a unui pointer către destinație, în caz că cel care le apelează vrea să-l
folosească.

Acum că am făcut asta, vreau doar să subliniez repede că putem folosi tehnica asta
ca să parcurgem bytes-ii *oricărui* obiect în C: `float`-uri, `struct`-uri sau
orice altceva!

Hai să mai luăm un exemplu din lumea reală, cu funcția `qsort()` din biblioteca
standard, care poate sorta *orice* datorită magiei `void*`-urilor.

(În exemplul următor poți ignora cuvântul `const`, pe care încă nu l-am
discutat.)

```c numbers
#include <stdio.h>
#include <stdlib.h>

// The type of structure we're going to sort
struct animal {
    char *name;
    int leg_count;
};

// This is a comparison function called by qsort() to help it determine
// what exactly to sort by. We'll use it to sort an array of struct
// animals by leg_count.
int compar(const void *elem1, const void *elem2)
{
    // We know we're sorting struct animals, so let's make both
    // arguments pointers to struct animals
    const struct animal *animal1 = elem1;
    const struct animal *animal2 = elem2;

    // Return <0 =0 or >0 depending on whatever we want to sort by.

    // Let's sort ascending by leg_count, so we'll return the difference
    // in the leg_counts
    if (animal1->leg_count > animal2->leg_count)
        return 1;
    
    if (animal1->leg_count < animal2->leg_count)
        return -1;

    return 0;
}

int main(void)
{
    // Let's build an array of 4 struct animals with different
    // characteristics. This array is out of order by leg_count, but
    // we'll sort it in a second.
    struct animal a[4] = {
        {.name="Dog", .leg_count=4},
        {.name="Monkey", .leg_count=2},
        {.name="Antelope", .leg_count=4},
        {.name="Snake", .leg_count=0}
    };

    // Call qsort() to sort the array. qsort() needs to be told exactly
    // what to sort this data by, and we'll do that inside the compar()
    // function.
    //
    // This call is saying: qsort array a, which has 4 elements, and
    // each element is sizeof(struct animal) bytes big, and this is the
    // function that will compare any two elements.
    qsort(a, 4, sizeof(struct animal), compar);

    // Print them all out
    for (int i = 0; i < 4; i++) {
        printf("%d: %s\n", a[i].leg_count, a[i].name);
    }
}
```

Atâta timp cât îi dai lui `qsort()` o funcție care poate compara două elemente
din array-ul pe care vrei să-l sortezi, poate sorta orice. Și face asta fără să
aibă nevoie ca tipurile elementelor să fie scrise fix undeva în ea. `qsort()`
doar rearanjează blocuri de bytes, pe baza rezultatelor funcției `compar()` pe
care i-ai dat-o.

[^1]: Amintește-ți că operatorul `sizeof` îți spune dimensiunea în bytes a unui
    obiect din memorie.

[^2]: Sau într-un string, care e de fapt un array de `char`-uri. Oarecum ciudat,
    poți avea fără probleme și un pointer care arată către poziția aflată *imediat
    după* sfârșitul array-ului și poți face în continuare calcule cu el. Doar
    că nu-l poți dereferenția cât timp e acolo.

[^3]: <https://beej.us/guide/bgclr/html/split/stdlib.html#man-qsort>

[^4]: <https://beej.us/guide/bgclr/html/split/stdlib.html#man-bsearch>

[^5]: Pentru că, ține minte, notația de array e doar o dereferențiere și niște
    calcule cu pointeri, iar un `void*` nu poate fi dereferențiat!

[^6]: Poți și să faci *cast* `void*`-ului la alt tip, dar încă n-am ajuns la
    cast-uri.
