# 12 Alocarea manuală a memoriei {#12-manual-memory-allocation}

Aici e una dintre marile zone în care C se desparte, probabil, de limbajele
pe care le știi deja: *gestionarea manuală a memoriei*.

Alte limbaje folosesc numărarea referințelor, garbage collection sau alte
mijloace ca să decidă când să aloce memorie nouă pentru niște date – și
când s-o elibereze, atunci când nicio variabilă nu mai face referire la ea.

Și e frumos așa. E frumos să nu-ți faci griji, să renunți pur și simplu la
toate referințele către un obiect și să ai încredere că, la un moment dat,
memoria asociată cu el va fi eliberată.

Dar C nu e chiar așa, nu în totalitate.

Desigur, în C unele variabile sunt alocate și eliberate automat când intră
și ies din domeniul de vizibilitate (scope). Le numim variabile automatice.
Sunt variabilele „locale” obișnuite, banale, cu domeniu de vizibilitate de
bloc. Nicio problemă.

Dar ce faci dacă vrei ca ceva să trăiască mai mult decât un anumit bloc?
Aici intră în scenă gestionarea manuală a memoriei.

Îi poți spune explicit lui C să-ți aloce un anumit număr de bytes pe care
să-i folosești cum vrei. Iar bytes-ii ăștia vor rămâne alocați până când
eliberezi explicit memoria respectivă[^1].

E important să eliberezi memoria cu care ai terminat! Dacă n-o faci, numim
asta *memory leak* (scurgere de memorie), iar procesul tău va continua să
țină rezervată memoria aceea până când se termină.

*Dacă ai alocat-o manual, trebuie s-o eliberezi tot manual când ai terminat
cu ea.*

Deci cum facem asta? Vom învăța câteva funcții noi și ne vom folosi de
operatorul `sizeof` ca să aflăm câți bytes trebuie să alocăm.

În jargonul obișnuit din C, programatorii spun că variabilele locale
automatice sunt alocate „pe stivă” (on the stack), iar memoria alocată manual
e „pe heap”. Specificația nu vorbește despre niciunul dintre lucrurile
astea, dar toți programatorii C vor ști despre ce vorbești dacă le
pomenești.

Toate funcțiile pe care le vom învăța în capitolul ăsta se găsesc în
`<stdlib.h>`.

## 12.1 Alocare și eliberare, `malloc()` și `free()` {#121-allocating-and-deallocating-malloc-and-free}

Funcția `malloc()` primește un număr de bytes de alocat și returnează un
pointer void către blocul acela de memorie proaspăt alocată.

Fiindcă e un `void*`, îl poți atribui oricărui tip de pointer vrei… în mod
normal, acesta va corespunde într-un fel numărului de bytes pe care îi
aloci.

Deci… câți bytes ar trebui să aloc? Ne putem ajuta de `sizeof` pentru asta.
Dacă vrem să alocăm destul loc pentru un singur `int`, putem folosi
`sizeof(int)` și să-l dăm lui `malloc()`.

După ce am terminat cu o bucată de memorie alocată, putem apela `free()` ca
să arătăm că am terminat cu memoria aceea și că poate fi folosită pentru
altceva. Ca argument îi dai același pointer pe care l-ai primit de la
`malloc()` (sau o copie a lui). Folosirea unei zone de memorie după ce i-ai
dat `free()` e comportament nedefinit.

Hai să încercăm. Vom aloca destulă memorie pentru un `int`, apoi vom pune
ceva acolo și apoi îl vom afișa.

```c
// Allocate space for a single int (sizeof(int) bytes-worth):

int *p = malloc(sizeof(int));

*p = 12;  // Store something there

printf("%d\n", *p);  // Print it: 12

free(p);  // All done with that memory

//*p = 3490;  // ERROR: undefined behavior! Use after free()!
```

Acum, în exemplul ăsta făcut special, nu prea câștigăm nimic. Puteam folosi
pur și simplu un `int` automatic și ar fi mers. Dar vom vedea că posibilitatea
de a aloca memorie în felul ăsta are avantajele ei, mai ales cu structuri de
date mai complexe.

Încă un lucru pe care îl vei vedea des profită de faptul că `sizeof` îți
poate da dimensiunea tipului rezultat al oricărei expresii constante. Așa
că poți pune acolo și un nume de variabilă și să folosești asta. Iată un
exemplu, la fel ca cel de dinainte:

```c
int *p = malloc(sizeof *p);  // *p is an int, so same as sizeof(int)
```

## 12.2 Verificarea erorilor {#122-error-checking}

Toate funcțiile de alocare returnează un pointer către bucata de memorie
proaspăt alocată sau `NULL` dacă memoria nu poate fi alocată dintr-un motiv
sau altul.

Unele sisteme de operare, cum e Linux, pot fi configurate astfel încât
`malloc()` să nu returneze niciodată `NULL`, chiar dacă ai rămas fără
memorie. Dar, cu toate astea, ar trebui să-ți scrii mereu codul cu gândul
la protecții.

```c
int *x;

x = malloc(sizeof(int) * 10);

if (x == NULL) {
    printf("Error allocating 10 ints\n");
    // do something here to handle it
}
```

Iată un tipar des întâlnit, în care facem atribuirea și condiția pe aceeași
linie:

```c
int *x;

if ((x = malloc(sizeof(int) * 10)) == NULL) {
    printf("Error allocating 10 ints\n");
    // do something here to handle it
}
```

## 12.3 Alocarea de spațiu pentru un array {#123-allocating-space-for-an-array}

Am văzut cum alocăm spațiu pentru un singur lucru; acum, ce facem pentru o
grămadă de lucruri într-un array?

În C, un array e o grămadă de lucruri de același fel, unul după altul,
într-o bucată continuă de memorie.

Putem aloca o bucată continuă de memorie – am văzut cum se face. Dacă am
vrea 3490 de bytes de memorie, am putea pur și simplu să-i cerem:

```c
char *p = malloc(3490);  // Voila
```

Și – chiar așa! – ăsta e un array de 3490 de `char`-uri (adică un string!),
fiindcă fiecare `char` are 1 byte. Cu alte cuvinte, `sizeof(char)` e `1`.

Atenție: memoria proaspăt alocată nu e inițializată deloc – e plină de
gunoi. Curăț-o cu `memset()` dacă vrei, sau vezi `calloc()`, mai jos.

Dar putem pur și simplu să înmulțim dimensiunea lucrului pe care îl vrem cu
numărul de elemente pe care le vrem și apoi să le accesăm fie cu notația de
pointer, fie cu cea de array. Exemplu!

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    // Allocate space for 10 ints
    int *p = malloc(sizeof(int) * 10);

    // Assign them values 0-45:
    for (int i = 0; i < 10; i++)
        p[i] = i * 5;

    // Print all values 0, 5, 10, 15, ..., 40, 45
    for (int i = 0; i < 10; i++)
        printf("%d\n", p[i]);

    // Free the space
    free(p);
}
```

Cheia e în linia aceea cu `malloc()`. Dacă știm că fiecare `int` are nevoie
de `sizeof(int)` bytes și știm că vrem 10 bucăți, putem aloca exact atâția
bytes cu:

```c
sizeof(int) * 10
```

Iar trucul ăsta merge pentru orice tip. Dă-l pur și simplu lui `sizeof` și
înmulțește cu dimensiunea array-ului.

## 12.4 O alternativă: `calloc()` {#124-an-alternative-calloc}

E o altă funcție de alocare care merge asemănător cu `malloc()`, cu două
diferențe esențiale:

- În loc de un singur argument, îi dai dimensiunea unui element și numărul
  de elemente pe care vrei să le aloci. Parcă e făcută pentru alocat
  array-uri.
- Umple memoria cu zero.

Tot `free()` folosești ca să eliberezi memoria obținută cu `calloc()`.

Iată o comparație între `calloc()` și `malloc()`.

```c
// Allocate space for 10 ints with calloc(), initialized to 0:
int *p = calloc(10, sizeof(int));

// Allocate space for 10 ints with malloc(), initialized to 0:
int *q = malloc(10 * sizeof(int));
memset(q, 0, 10 * sizeof(int));   // set to 0
```

Încă o dată, rezultatul e același pentru amândouă, doar că `malloc()` nu
pune memoria pe zero în mod implicit.

## 12.5 Schimbarea dimensiunii alocate cu `realloc()` {#125-changing-allocated-size-with-realloc}

Dacă ai alocat deja 10 `int`-uri, dar mai târziu decizi că ai nevoie de 20,
ce poți face?

O variantă e să aloci spațiu nou și apoi să copiezi memoria acolo cu
`memcpy()`… dar se pare că uneori nu trebuie să muți nimic. Și există o
funcție care e exact atât de deșteaptă încât să facă ce trebuie în toate
situațiile potrivite: `realloc()`.

Primește un pointer către o memorie alocată anterior (de `malloc()` sau
`calloc()`) și noua dimensiune pe care să o aibă zona de memorie.

Apoi mărește sau micșorează memoria aceea și returnează un pointer către
ea. Uneori poate returna același pointer (dacă datele n-au trebuit copiate
în altă parte), alteori poate returna unul diferit (dacă datele chiar au
trebuit copiate).

Ai grijă ca, atunci când apelezi `realloc()`, să specifici numărul de
*bytes* de alocat, nu doar numărul de elemente ale array-ului! Adică:

```c
num_floats *= 2;

np = realloc(p, num_floats);  // WRONG: need bytes, not number of elements!

np = realloc(p, num_floats * sizeof(float));  // Better!
```

Hai să alocăm un array de 20 de `float`-uri, apoi să ne răzgândim și să-l
facem un array de 40.

Vom atribui valoarea returnată de realloc() unui alt pointer, ca să putem
verifica dacă e NULL. Dacă nu e, atunci îl putem reatribui pointerului
nostru original. (Dacă am atribui valoarea returnată direct pointerului
original, l-am pierde dacă funcția ar returna `NULL` și n-am mai avea cum
să-l recuperăm.)

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    // Allocate space for 20 floats
    float *p = malloc(sizeof *p * 20);  // sizeof *p same as sizeof(float)

    // Assign them fractional values 0.0-1.0:
    for (int i = 0; i < 20; i++)
        p[i] = i / 20.0;

    // But wait! Let's actually make this an array of 40 elements
    float *new_p = realloc(p, sizeof *p * 40);

    // Check to see if we successfully reallocated
    if (new_p == NULL) {
        printf("Error reallocing\n");
        return 1;
    }

    // If we did, we can just reassign p
    p = new_p;

    // And assign the new elements values in the range 1.0-2.0
    for (int i = 20; i < 40; i++)
        p[i] = 1.0 + (i - 20) / 20.0;

    // Print all values 0.0-2.0 in the 40 elements:
    for (int i = 0; i < 40; i++)
        printf("%f\n", p[i]);

    // Free the space
    free(p);
}
```

Observă cum am luat valoarea returnată de `realloc()` și am reatribuit-o
aceleiași variabile pointer `p` pe care o dăduserăm ca argument. Se face
destul de des așa.

Și dacă linia 7 ți se pare ciudată, cu `sizeof *p` acolo, amintește-ți că
`sizeof` lucrează cu dimensiunea tipului expresiei. Iar tipul lui `*p` e
`float`, deci linia aceea e echivalentă cu `sizeof(float)`.

În sfârșit, poate părea un pic ciudat că n-am nicăieri un `free(new_p)`,
deși ăsta e pointerul returnat de `realloc()`. Motivul e că îl copiem pe
`new_p` în `p` pe linia 23, deci amândoi au aceeași valoare; adică amândoi
arată spre aceeași bucată de memorie și există doar bucata aceea. Așa că,
atunci când dau `free()`, aș putea de fapt elibera pe oricare dintre ei, cu
același efect.

### 12.5.1 Citirea unor linii de lungime arbitrară {#1251-reading-in-lines-of-arbitrary-length}

Vreau să demonstrez două lucruri cu exemplul ăsta complet.

1.  Folosirea lui `realloc()` ca să mărim un buffer pe măsură ce citim mai
    multe date.
2.  Folosirea lui `realloc()` ca să micșorăm buffer-ul exact la dimensiunea
    potrivită după ce am terminat de citit.

Ce vedem aici e o buclă care apelează `fgetc()` iar și iar ca să adauge
într-un buffer, până când vedem că ultimul caracter e un newline (sfârșit de
linie).

Odată ce găsește newline-ul, micșorează buffer-ul exact la dimensiunea
potrivită și îl returnează.

```c numbers
#include <stdio.h>
#include <stdlib.h>

// Read a line of arbitrary size from a file
//
// Returns a pointer to the line.
// Returns NULL on EOF or error.
//
// It's up to the caller to free() this pointer when done with it.
//
// Note that this strips the newline from the result. If you need
// it in there, probably best to switch this to a do-while.

char *readline(FILE *fp)
{
    int offset = 0;   // Index next char goes in the buffer
    int bufsize = 4;  // Preferably power of 2 initial size
    char *buf;        // The buffer
    int c;            // The character we've read in

    buf = malloc(bufsize);  // Allocate initial buffer

    if (buf == NULL)   // Error check
        return NULL;

    // Main loop--read until newline or EOF
    while (c = fgetc(fp), c != '\n' && c != EOF) {

        // Check if we're out of room in the buffer accounting
        // for the extra byte for the NUL terminator
        if (offset == bufsize - 1) {  // -1 for the NUL terminator
            bufsize *= 2;  // 2x the space

            char *new_buf = realloc(buf, bufsize);

            if (new_buf == NULL) {
                free(buf);   // On error, free and bail
                return NULL;
            }

            buf = new_buf;  // Successful realloc
        }

        buf[offset++] = c;  // Add the byte onto the buffer
    }

    // We hit newline or EOF...

    // If at EOF and we read no bytes, free the buffer and
    // return NULL to indicate we're at EOF:
    if (c == EOF && offset == 0) {
        free(buf);
        return NULL;
    }

    // Shrink to fit
    if (offset < bufsize - 1) {  // If we're short of the end
        char *new_buf = realloc(buf, offset + 1); // +1 for NUL terminator

        // If successful, point buf to new_buf;
        // otherwise we'll just leave buf where it is
        if (new_buf != NULL)
            buf = new_buf;
    }

    // Add the NUL terminator
    buf[offset] = '\0';

    return buf;
}

int main(void)
{
    FILE *fp = fopen("foo.txt", "r");

    char *line;

    while ((line = readline(fp)) != NULL) {
        printf("%s\n", line);
        free(line);
    }

    fclose(fp);
}
```

Când crești memoria așa, e obișnuit (deși nu e deloc o lege) să dublezi
spațiul la fiecare pas, doar ca să reduci la minimum numărul de
`realloc()`-uri.

În sfârșit, poate observi că `readline()` returnează un pointer către un
buffer alocat cu `malloc()`. Prin urmare, cel care o apelează trebuie să
dea explicit `free()` memoriei aceleia când a terminat cu ea.

### 12.5.2 `realloc()` cu `NULL` {#1252-realloc-with-null}

Moment de cultură generală! Liniile astea două sunt echivalente:

```c
char *p = malloc(3490);
char *p = realloc(NULL, 3490);
```

Asta poate fi comod dacă ai un fel de buclă de alocare și nu vrei să tratezi
separat primul `malloc()`.

```c
int *p = NULL;
int length = 0;

while (!done) {
    // Allocate 10 more ints:
    length += 10;
    p = realloc(p, sizeof *p * length);

    // Do amazing things
    // ...
}
```

În exemplul ăsta n-am avut nevoie de un `malloc()` inițial, fiindcă `p` era
`NULL` de la început.

## 12.6 Alocări aliniate {#126-aligned-allocations}

Probabil n-o să ai nevoie să folosești asta.

Și nu vreau să mă pierd prea mult în detalii vorbind despre asta acum, dar
există un lucru numit *aliniere a memoriei* (memory alignment), care are
legătură cu faptul că adresa de memorie (valoarea pointerului) e un
multiplu al unui anumit număr.

De exemplu, un sistem poate cere ca valorile pe 16 biți să înceapă la adrese
de memorie care sunt multipli de 2. Sau ca valorile pe 64 de biți să înceapă
la adrese de memorie care sunt multipli de 2, 4 sau 8, de exemplu. Depinde
de procesor.

Unele sisteme cer genul ăsta de aliniere pentru acces rapid la memorie,
iar unele chiar ca să poată accesa memoria deloc.

Acum, dacă folosești `malloc()`, `calloc()` sau `realloc()`, C îți va da o
bucată de memorie bine aliniată pentru absolut orice valoare, chiar și
pentru `struct`-uri. Merge în toate cazurile.

Dar pot fi momente în care știi că niște date pot fi aliniate la o limită
mai mică sau, dintr-un motiv sau altul, trebuie aliniate la una mai mare.
Îmi închipui că asta e mai des întâlnit în programarea sistemelor
embedded.

În cazurile astea, poți specifica o aliniere cu `aligned_alloc()`.

Alinierea e o putere întreagă a lui doi mai mare ca zero, deci `2`, `4`,
`8`, `16` etc., și i-o dai lui `aligned_alloc()` înaintea numărului de
bytes care te interesează.

Cealaltă restricție e că numărul de bytes pe care îl aloci trebuie să fie
un multiplu al alinierii. Dar asta s-ar putea schimba. Vezi [C
Defect Report
460](http://www.open-std.org/jtc1/sc22/wg14/www/docs/summary.htm#dr_460)[^2]

Hai să facem un exemplu, alocând la o limită de 64 de bytes:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void)
{
    // Allocate 256 bytes aligned on a 64-byte boundary
    char *p = aligned_alloc(64, 256);  // 256 == 64 * 4

    // Copy a string in there and print it
    strcpy(p, "Hello, world!");
    printf("%s\n", p);

    // Free the space
    free(p);
}
```

Vreau să las aici o notă despre `realloc()` și `aligned_alloc()`.
`realloc()` nu are nicio garanție de aliniere, așa că, dacă ai nevoie de
spațiu realocat și aliniat, va trebui s-o faci pe calea grea, cu
`memcpy()`.

Iată o funcție `aligned_realloc()` nestandard, dacă ai nevoie de ea:

```c
void *aligned_realloc(void *ptr, size_t old_size, size_t alignment,
                                                               size_t size)
{
    char *new_ptr = aligned_alloc(alignment, size);

    if (new_ptr == NULL)
        return NULL;

    size_t copy_size = old_size < size? old_size: size;  // get min

    if (ptr != NULL)
        memcpy(new_ptr, ptr, copy_size);

    free(ptr);

    return new_ptr;
}
```

Observă că *întotdeauna* copiază datele, ceea ce ia timp, în timp ce
adevăratul `realloc()` va evita asta dacă poate. Deci nu e deloc eficient.
Evită să ai nevoie să realoci date cu aliniere personalizată.

[^1]: Sau până când programul se termină, caz în care toată memoria alocată
    de el e eliberată. Asterisc: unele sisteme îți permit să aloci memorie
    care rămâne și după ce programul se termină, dar asta depinde de
    sistem, iese din domeniul ghidului ăstuia și sigur n-o să faci asta din
    greșeală.

[^2]: <http://www.open-std.org/jtc1/sc22/wg14/www/docs/summary.htm#dr_460>
