# 6 Array-uri {#6-arrays}

> *„Indicii array-urilor ar trebui să înceapă de la 0 sau de la 1? Compromisul
> meu, 0,5, a fost respins fără, după părerea mea, o analiză serioasă.”*
>
> –Stan Kelly-Bootle, informatician

Din fericire, C are array-uri. Adică, știu că e considerat un limbaj de nivel
jos[^1], dar măcar are conceptul de array încorporat. Și cum o grămadă de
limbaje s-au inspirat din sintaxa lui C, probabil că ești deja obișnuit să
folosești `[` și `]` ca să declari și să folosești array-uri.

Dar C *abia dacă* are array-uri! Cum vom afla mai târziu, array-urile sunt
doar zahăr sintactic în C – în adâncul lor sunt de fapt tot pointeri și
chestii de-astea. *Panică!* Dar deocamdată hai să le folosim pur și simplu ca
array-uri. *Pfiu*.

## 6.1 Un exemplu simplu {#61-easy-example}

Hai să scoatem repede un exemplu:

```c numbers
#include <stdio.h>

int main(void)
{
    int i;
    float f[4];  // Declare an array of 4 floats

    f[0] = 3.14159;  // Indexing starts at 0, of course.
    f[1] = 1.41421;
    f[2] = 1.61803;
    f[3] = 2.71828;

    // Print them all out:

    for (i = 0; i < 4; i++) {
        printf("%f\n", f[i]);
    }
}
```

Când declari un array, trebuie să-i dai o dimensiune. Iar dimensiunea trebuie
să fie fixă[^2].

În exemplul de mai sus, am făcut un array de 4 `float`-uri. Valoarea dintre
parantezele drepte din declarație ne spune asta.

Mai jos, în liniile următoare, accesăm valorile din array, ca să le setăm sau
să le citim, tot cu paranteze drepte.

Sper că arată cunoscut din limbajele pe care le știi deja!

## 6.2 Cum să afli care e lungimea unui array {#62-getting-the-length-of-an-array}

Nu poți… cam așa ceva. C nu ține minte informația asta[^3]. Trebuie să o
gestionezi separat, într-o altă variabilă.

Când zic „nu poți”, de fapt vreau să spun că există unele situații în care
*poți*. Există un truc ca să afli numărul de elemente dintr-un array în
domeniul de vizibilitate (scope) în care e declarat array-ul. Dar, în general,
asta nu va merge cum vrei dacă dai array-ul ca argument unei funcții[^4].

Hai să ne uităm la trucul ăsta. Ideea de bază e că iei `sizeof` din array și
apoi împarți la dimensiunea fiecărui element ca să obții lungimea. De exemplu,
dacă un `int` are 4 bytes și array-ul are 32 de bytes, înseamnă că încap acolo
$\frac{32}{4}$, adică $8$ `int`-uri.

```c
int x[12];  // 12 ints

printf("%zu\n", sizeof x);     // 48 total bytes
printf("%zu\n", sizeof(int));  // 4 bytes per int

printf("%zu\n", sizeof x / sizeof(int));  // 48/4 = 12 ints!
```

Dacă e un array de `char`-uri, atunci `sizeof` din array *este* numărul de
elemente, pentru că `sizeof(char)` e definit ca fiind 1. Pentru orice altceva,
trebuie să împarți la dimensiunea fiecărui element.

Dar trucul ăsta merge doar în domeniul de vizibilitate în care a fost definit
array-ul. Dacă dai array-ul unei funcții, nu mai merge. Nici măcar dacă îl faci
„mare” în semnătura funcției:

```c
void foo(int x[12])
{
    printf("%zu\n", sizeof x);     // 8?! What happened to 48?
    printf("%zu\n", sizeof(int));  // 4 bytes per int

    printf("%zu\n", sizeof x / sizeof(int));  // 8/4 = 2 ints?? WRONG.
}
```

Asta pentru că atunci când „dai” array-uri funcțiilor, dai de fapt doar un
pointer către primul element, și asta măsoară `sizeof`. Mai multe despre asta
în secțiunea [Cum dai array-uri cu o singură dimensiune
funcțiilor](#662-passing-single-dimensional-arrays-to-functions), mai jos.

Încă un lucru pe care îl poți face cu `sizeof` și array-urile e să afli
dimensiunea unui array cu un număr fix de elemente fără să declari array-ul.
E la fel cum poți afla dimensiunea unui `int` cu `sizeof(int)`.

De exemplu, ca să vezi câți bytes ar trebui pentru un array de 48 de
`double`-uri, poți face așa:

```c
sizeof(double [48]);
```

## 6.3 Inițializarea array-urilor {#63-array-initializers}

Poți inițializa un array cu constante dinainte:

```c numbers
#include <stdio.h>

int main(void)
{
    int i;
    int a[5] = {22, 37, 3490, 18, 95};  // Initialize with these values

    for (i = 0; i < 5; i++) {
        printf("%d\n", a[i]);
    }
}
```

N-ar trebui să ai niciodată mai multe elemente în inițializare decât încap în
array, altfel compilatorul se va enerva:

```shell
foo.c: In function ‘main’:
foo.c:6:39: warning: excess elements in array initializer
    6 |     int a[5] = {22, 37, 3490, 18, 95, 999};
      |                                       ^~~
foo.c:6:39: note: (near initialization for ‘a’)
```

Dar (fapt amuzant!) poți avea *mai puține* elemente în inițializare decât
încap în array. Restul elementelor din array vor fi inițializate automat cu
zero. Asta e valabil în general pentru toate tipurile de inițializare a
array-urilor: dacă ai o inițializare, tot ce nu e setat explicit la o valoare
va fi setat la zero.

```c
int a[5] = {22, 37, 3490};

// is the same as:

int a[5] = {22, 37, 3490, 0, 0};
```

Vei vedea des scurtătura asta într-o inițializare, când vrei să pui un array
întreg pe zero:

```c
int a[100] = {0};
```

Care înseamnă: „Fă primul element zero, apoi fă automat și restul zero.”

Poți seta și anumite elemente din array în inițializare, specificând un index
pentru valoare! Când faci asta, C va continua bucuros să inițializeze valorile
următoare pentru tine până se termină inițializarea, umplând tot restul cu `0`.

Ca să faci asta, pune indexul între paranteze drepte, cu un `=` după el, și apoi
scrie valoarea.

Iată un exemplu în care construim un array:

```c
int a[10] = {0, 11, 22, [5]=55, 66, 77};
```

Pentru că am pus indexul 5 ca punct de plecare pentru `55`, datele din array
vor fi:

```text
0 11 22 0 0 55 66 77 0 0
```

Poți pune acolo și expresii constante simple.

```c
#define COUNT 5

int a[COUNT] = {[COUNT-3]=3, 2, 1};
```

ceea ce ne dă:

```text
0 0 3 2 1
```

În sfârșit, poți lăsa C să calculeze dimensiunea array-ului din inițializare,
pur și simplu nescriind dimensiunea:

```c
int a[3] = {22, 37, 3490};

// is the same as:

int a[] = {22, 37, 3490};  // Left the size off!
```

## 6.4 În afara limitelor! {#64-out-of-bounds}

C nu te oprește să accesezi array-urile în afara limitelor. S-ar putea nici
măcar să nu te avertizeze.

Hai să furăm exemplul de mai sus și să tot afișăm dincolo de capătul
array-ului. Are doar 5 elemente, dar hai să încercăm să afișăm 10 și să vedem
ce se întâmplă:

```c numbers
#include <stdio.h>

int main(void)
{
    int i;
    int a[5] = {22, 37, 3490, 18, 95};

    for (i = 0; i < 10; i++) {  // BAD NEWS: printing too many elements!
        printf("%d\n", a[i]);
    }
}
```

Pe calculatorul meu, afișează:

```text
22
37
3490
18
95
32765
1847052032
1780534144
-56487472
21890
```

Vai! Ce-i asta? Ei bine, se pare că afișarea dincolo de capătul unui array duce
la ceea ce programatorii C numesc *comportament nedefinit* (undefined behavior).
Vom mai vorbi despre bestia asta mai târziu, dar deocamdată înseamnă: „Ai făcut
ceva rău și orice se poate întâmpla cât rulează programul tău.”

Și prin orice înțeleg de obicei lucruri ca: găsești zerouri, găsești numere
fără sens sau programul crapă. Dar, de fapt, specificația C spune că în situația
asta compilatorul are voie să genereze cod care face *orice*[^5].

Pe scurt: nu face nimic care duce la comportament nedefinit. Niciodată[^6].

## 6.5 Array-uri multidimensionale {#65-multidimensional-arrays}

Poți adăuga câte dimensiuni vrei array-urilor tale.

```c
int a[10];
int b[2][7];
int c[4][5][6];
```

Ele sunt păstrate în memorie în [ordinea pe
rânduri](https://en.wikipedia.org/wiki/Row-_and_column-major_order)[^7] (row-major
order). Asta înseamnă că, la un array 2D, primul index indică rândul, iar al
doilea coloana.

Poți folosi inițializări și la array-urile multidimensionale, punându-le una în
alta:

```c numbers
#include <stdio.h>

int main(void)
{
    int row, col;

    int a[2][5] = {      // Initialize a 2D array
        {0, 1, 2, 3, 4},
        {5, 6, 7, 8, 9}
    };

    for (row = 0; row < 2; row++) {
        for (col = 0; col < 5; col++) {
            printf("(%d,%d) = %d\n", row, col, a[row][col]);
        }
    }
}
```

Cu rezultatul:

```text
(0,0) = 0
(0,1) = 1
(0,2) = 2
(0,3) = 3
(0,4) = 4
(1,0) = 5
(1,1) = 6
(1,2) = 7
(1,3) = 8
(1,4) = 9
```

Și poți inițializa cu indecși expliciți:

```c
// Make a 3x3 identity matrix

int a[3][3] = {[0][0]=1, [1][1]=1, [2][2]=1};
```

ceea ce construiește un array 2D ca ăsta:

```text
1 0 0
0 1 0
0 0 1
```

## 6.6 Array-uri și pointeri {#66-arrays-and-pointers}

\[*Ca din întâmplare*\] Deci… se poate să fi pomenit mai sus că array-urile
sunt, în adâncul lor, pointeri? Ar fi bine să facem acum o scufundare scurtă în
subiect, ca lucrurile să nu fie complet confuze. Mai târziu ne vom uita la
adevărata relație dintre array-uri și pointeri, dar deocamdată vreau doar să ne
uităm la cum dai array-uri funcțiilor.

### 6.6.1 Cum obții un pointer către un array {#661-getting-a-pointer-to-an-array}

Vreau să-ți spun un secret. În general, când un programator C vorbește despre
un pointer către un array, vorbește despre un pointer *către primul element*
al array-ului[^8].

Așa că hai să obținem un pointer către primul element al unui array.

```c numbers
#include <stdio.h>

int main(void)
{
    int a[5] = {11, 22, 33, 44, 55};
    int *p;

    p = &a[0];  // p points to the array
                // Well, to the first element, actually

    printf("%d\n", *p);  // Prints "11"
}
```

Asta se face atât de des în C încât limbajul ne dă o scurtătură:

```c numbers
p = &a[0];  // p points to the array

// is the same as:

p = a;      // p points to the array, but much nicer-looking!
```

Simplul nume al array-ului, scris singur, e același lucru cu un pointer către
primul element al array-ului! O să folosim asta din plin în exemplele care
urmează.

Dar stai puțin – `p` nu e un `int*`? Și `*p` ne dă `11`, la fel ca `a[0]`?
Daaaa. Începi să întrezărești cum sunt legate array-urile și pointerii în C.
(Vom vorbi mult mai mult despre asta în capitolul [Pointeri II](pointers2.md),
la [Echivalența array/pointer](pointers2.md#112-arraypointer-equivalence).)

### 6.6.2 Cum dai array-uri cu o singură dimensiune funcțiilor {#662-passing-single-dimensional-arrays-to-functions}

Hai să facem un exemplu cu un array cu o singură dimensiune. O să scriu câteva
funcții cărora le putem da array-ul și care fac lucruri diferite.

Pregătește-te pentru niște semnături de funcții care o să-ți dea pe spate!

```c numbers
#include <stdio.h>

// Passing as a pointer to the first element
void times2(int *a, int len)
{
    for (int i = 0; i < len; i++)
        printf("%d\n", a[i] * 2);
}

// Same thing, but using array notation
void times3(int a[], int len)
{
    for (int i = 0; i < len; i++)
        printf("%d\n", a[i] * 3);
}

// Same thing, but using array notation with size
void times4(int a[5], int len)
{
    for (int i = 0; i < len; i++)
        printf("%d\n", a[i] * 4);
}

int main(void)
{
    int x[5] = {11, 22, 33, 44, 55};

    times2(x, 5);
    times3(x, 5);
    times4(x, 5);
}
```

Toate aceste feluri de a scrie array-ul ca parametru al funcției sunt
identice.

```c
void times2(int *a, int len)
void times3(int a[], int len)
void times4(int a[5], int len)
```

La cei care scriu C în mod obișnuit, primul e de departe cel mai folosit.

Și, de fapt, în ultimul caz compilatorului nici nu-i pasă ce număr pui acolo
(în afară de faptul că trebuie să fie mai mare decât zero[^9]). Nu impune
absolut nimic.

Acum că am zis asta, dimensiunea array-ului din declarația funcției *chiar*
contează când dai array-uri multidimensionale funcțiilor, dar revenim la asta.

### 6.6.3 Cum modifici array-uri în funcții {#663-changing-arrays-in-functions}

Am spus că array-urile sunt doar pointeri deghizați. Asta înseamnă că, dacă dai
un array unei funcții, probabil îi dai un pointer către primul element din
array.

Dar dacă funcția are un pointer către date, poate să modifice datele alea!
Așa că modificările pe care o funcție le face unui array vor fi vizibile și în
afară, la cel care a apelat-o.

Iată un exemplu în care dăm unei funcții un pointer către un array, funcția
modifică valorile din array, iar modificările sunt vizibile în afară, la cel
care a apelat-o.

```c numbers
#include <stdio.h>

void double_array(int *a, int len)
{
    // Multiply each element by 2
    //
    // This doubles the values in x in main() since x and a both point
    // to the same array in memory!

    for (int i = 0; i < len; i++)
        a[i] *= 2;
}

int main(void)
{
    int x[5] = {1, 2, 3, 4, 5};

    double_array(x, 5);

    for (int i = 0; i < 5; i++)
        printf("%d\n", x[i]);  // 2, 4, 6, 8, 10!
}
```

Deși am dat array-ul ca parametrul `a`, care e de tipul `int*`, uite cum îl
accesăm cu notația de array, cu `a[i]`! Ceeeee? E absolut permis.

Mai târziu, când vom vorbi despre echivalența dintre array-uri și pointeri, vom
vedea că asta are mult mai mult sens. Deocamdată ajunge să știi că funcțiile pot
face modificări în array-uri care sunt vizibile în afară, la cel care le-a
apelat.

### 6.6.4 Cum dai array-uri multidimensionale funcțiilor {#664-passing-multidimensional-arrays-to-functions}

Povestea se schimbă puțin când vorbim despre array-uri multidimensionale. C
trebuie să știe toate dimensiunile (în afară de prima), ca să aibă destule
informații să știe unde să se uite în memorie ca să găsească o valoare.

Iată un exemplu în care scriem explicit toate dimensiunile:

```c numbers
#include <stdio.h>

void print_2D_array(int a[2][3])
{
    for (int row = 0; row < 2; row++) {
        for (int col = 0; col < 3; col++)
            printf("%d ", a[row][col]);
        printf("\n");
    }
}

int main(void)
{
    int x[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    print_2D_array(x);
}
```

Dar în cazul ăsta, cele două[^10] sunt echivalente:

```c
void print_2D_array(int a[2][3])
void print_2D_array(int a[][3])
```

Compilatorului îi trebuie de fapt doar a doua dimensiune, ca să-și dea seama
cât să sară în memorie pentru fiecare pas al primei dimensiuni. În general,
trebuie să știe toate dimensiunile în afară de prima.

De asemenea, ține minte că compilatorul face o verificare minimă a limitelor la
compilare (dacă ai noroc), iar C nu face deloc verificarea limitelor la rulare.
Fără centuri de siguranță! Nu te izbi accesând elemente de array în afara
limitelor!

[^1]: Cel puțin în zilele noastre.

[^2]: Din nou, nu chiar, dar array-urile de lungime variabilă – al căror fan nu
    prea sunt – sunt o poveste pentru altă dată.

[^3]: Pentru că array-urile sunt, pe dedesubt, doar pointeri către primul
    element al array-ului, nu există nicio informație în plus care să
    păstreze lungimea.

[^4]: Pentru că atunci când dai un array unei funcții, de fapt dai doar un
    pointer către primul element al acelui array, nu array-ul „întreg”.

[^5]: Pe vremurile bune ale MS-DOS-ului, înainte să existe protecția memoriei,
    scriam niște cod C deosebit de abuziv, care intra intenționat în tot
    felul de comportamente nedefinite. Dar știam ce fac și lucrurile mergeau
    destul de bine. Până când am făcut un pas greșit care a blocat calculatorul
    și, cum am aflat la repornire, mi-a distrus toate setările din BIOS. A fost
    distractiv. (Salutări lui @man pentru vremurile alea frumoase.)

[^6]: Sunt multe lucruri care duc la comportament nedefinit, nu doar accesarea
    array-urilor în afara limitelor. Asta face limbajul C atât de
    *palpitant*.

[^7]: <https://en.wikipedia.org/wiki/Row-_and_column-major_order>

[^8]: Tehnic vorbind, asta nu e corect, pentru că un pointer către un array și
    un pointer către primul element al unui array au tipuri diferite. Dar o să
    dăm foc podului ăstuia când ajungem la el (burn that bridge).

[^9]: C11 §6.7.6.2¶1 cere ca ea să fie mai mare decât zero. Dar s-ar putea să
    vezi pe acolo cod cu array-uri declarate de lungime zero la sfârșitul
    `struct`-urilor, iar GCC e deosebit de îngăduitor cu asta, dacă nu compilezi
    cu `-pedantic`. Array-ul ăsta de lungime zero era un mecanism improvizat
    pentru a face structuri de lungime variabilă. Din păcate, tehnic vorbind
    accesarea unui astfel de array e comportament nedefinit, deși practic mergea
    peste tot. C99 a introdus în standard un înlocuitor bine definit numit
    *flexible array members* (membri array flexibili), despre care vom vorbi
    mai târziu.

[^10]: Și asta e echivalent: `void print_2D_array(int (*a)[3])`, dar asta e mai
    mult decât vreau să abordez acum.
