# 23 Pointeri III: pointeri către pointeri și altele {#23-pointers-iii-pointers-to-pointers-and-more}

Aici ne ocupăm de câteva utilizări intermediare și avansate ale pointerilor.
Dacă nu stăpânești bine pointerii, recitește capitolele anterioare despre
[pointeri](pointers.md) și [aritmetica pointerilor](pointers2.md) înainte să
te apuci de chestiile astea.

## 23.1 Pointeri către pointeri {#231-pointers-to-pointers}

Dacă poți avea un pointer către o variabilă, iar o variabilă poate fi un
pointer, poți avea un pointer către o variabilă care e ea însăși un pointer?

Da! Ăsta e un pointer către un pointer și e păstrat într-o variabilă de tip
pointer-pointer.

Înainte să ne apucăm de asta, vreau să încerc să-ți dau o *intuiție* despre
cum funcționează pointerii către pointeri.

Ține minte că un pointer e doar un număr. E un număr care reprezintă un index
în memoria calculatorului, de obicei unul unde se află o valoare care ne
interesează dintr-un motiv sau altul.

Pointerul ăla, care e un număr, trebuie păstrat undeva. Iar locul ăla e
memoria, la fel ca orice altceva[^1].

Dar pentru că e păstrat în memorie, trebuie să aibă un index la care e
păstrat, nu? Pointerul trebuie să aibă un index în memorie unde e păstrat. Iar
indexul ăla e un număr. E adresa pointerului. E un pointer către pointer.

Hai să începem cu un pointer obișnuit către un `int`, ca în capitolele de
dinainte:

```c numbers
#include <stdio.h>

int main(void)
{
    int x = 3490;  // Type: int
    int *p = &x;   // Type: pointer to an int

    printf("%d\n", *p);  // 3490
}
```

Destul de simplu, nu? Avem două tipuri: `int` și `int*`, iar pe `p` îl facem
să arate către `x`. Apoi putem dereferenția `p` pe linia 8 și afișa valoarea
`3490`.

Dar, cum spuneam, putem avea un pointer către orice variabilă… deci asta
înseamnă că putem avea un pointer către `p`?

Cu alte cuvinte, ce tip are expresia asta?

```c
int x = 3490;  // Type: int
int *p = &x;   // Type: pointer to an int

&p  // <-- What type is the address of p? AKA a pointer to p?
```

Dacă `x` e un `int`, atunci `&x` e un pointer către un `int`, pe care l-am
păstrat în `p`, care e de tip `int*`. Mă urmărești? (Repetă paragraful ăsta
până când da!)

Și prin urmare `&p` e un pointer către un `int*`, adică un „pointer către un
pointer către un `int`”. Adică „`int`-pointer-pointer”.

Ai prins? (Repetă paragraful de dinainte până când da!)

Tipul ăsta îl scriem cu două asteriscuri: `int **`. Hai să-l vedem în acțiune.

```c numbers
#include <stdio.h>

int main(void)
{
    int x = 3490;  // Type: int
    int *p = &x;   // Type: pointer to an int
    int **q = &p;  // Type: pointer to pointer to int

    printf("%d %d\n", *p, **q);  // 3490 3490
}
```

Hai să inventăm niște adrese închipuite pentru valorile de mai sus, ca
exemplu, și să vedem cum ar putea arăta cele trei variabile în memorie.
Valorile adreselor de mai jos sunt inventate de mine, doar ca exemplu:

| Variabila | Păstrată la adresa | Valoarea păstrată acolo |
| --- | --- | --- |
| `x` | `28350` | `3490` – valoarea din cod |
| `p` | `29122` | `28350` – adresa lui `x`! |
| `q` | `30840` | `29122` – adresa lui `p`! |

Chiar așa, hai să încercăm pe bune pe calculatorul meu[^2] și să afișăm
valorile pointerilor cu `%p`, iar eu o să refac același tabel cu referințele
reale (afișate în hex).

| Variabila | Păstrată la adresa | Valoarea păstrată acolo |
| --- | --- | --- |
| `x` | `0x7ffd96a07b94` | `3490` – valoarea din cod |
| `p` | `0x7ffd96a07b98` | `0x7ffd96a07b94` – adresa lui `x`! |
| `q` | `0x7ffd96a07ba0` | `0x7ffd96a07b98` – adresa lui `p`! |

Vezi că adresele astea sunt la fel, cu excepția ultimului byte, așa că
concentrează-te doar pe ăla.

Pe sistemul meu, `int`-urile au 4 bytes, de aceea vedem că adresa crește cu 4
de la `x` la `p`[^3] și apoi crește cu 8 de la `p` la `q`. Pe sistemul meu,
toți pointerii au 8 bytes.

Contează dacă e un `int*` sau un `int**`? Are unul mai mulți bytes decât
celălalt? Nu! Ține minte că toți pointerii sunt adrese, adică indecși în
memorie. Iar pe mașina mea poți reprezenta un index pe 8 bytes… nu contează ce
e păstrat la indexul ăla.

Acum uită-te ce am făcut pe linia 9 din exemplul de dinainte: l-am
*dereferențiat de două ori* pe `q` ca să ajungem înapoi la `3490`-ul nostru.

Ăsta e lucrul important despre pointeri și pointeri către pointeri:

- Poți obține un pointer către orice cu `&` (inclusiv către un pointer!)
- Poți obține lucrul către care arată un pointer cu `*` (inclusiv un
  pointer!)

Deci te poți gândi la `&` ca la ceva folosit ca să faci pointeri, iar la `*`
ca la inversul lui – merge în direcția opusă lui `&` – ca să ajungi la lucrul
către care se arată.

Din punctul de vedere al tipului, de fiecare dată când aplici `&`, se adaugă
încă un nivel de pointer către tip.

| Dacă ai | Atunci rulezi | Tipul rezultatului e |
| :--- | :---: | :--- |
| `int x` | `&x` | `int *` |
| `int *x` | `&x` | `int **` |
| `int **x` | `&x` | `int ***` |
| `int ***x` | `&x` | `int ****` |

Și de fiecare dată când folosești dereferențierea (`*`), se întâmplă invers:

| Dacă ai | Atunci rulezi | Tipul rezultatului e |
| :--- | :---: | :--- |
| `int ****x` | `*x` | `int ***` |
| `int ***x` | `*x` | `int **` |
| `int **x` | `*x` | `int *` |
| `int *x` | `*x` | `int` |

Reține că poți folosi mai multe `*`-uri la rând ca să dereferențiezi rapid,
exact cum am văzut în codul de exemplu cu `**q`, mai sus. Fiecare elimină un
nivel de indirectare.

| Dacă ai | Atunci rulezi | Tipul rezultatului e |
| :--- | :---: | :--- |
| `int ****x` | `***x` | `int *` |
| `int ***x` | `**x` | `int *` |
| `int **x` | `**x` | `int` |

În general, `&*E == E`[^4]. Dereferențierea „anulează” luarea adresei.

Dar `&` nu funcționează la fel – îl poți aplica doar câte o dată și trebuie
să păstrezi rezultatul într-o variabilă intermediară:

```c
int x = 3490;     // Type: int
int *p = &x;      // Type: int *, pointer to an int
int **q = &p;     // Type: int **, pointer to pointer to int
int ***r = &q;    // Type: int ***, pointer to pointer to pointer to int
int ****s = &r;   // Type: int ****, you get the idea
int *****t = &s;  // Type: int *****
```

### 23.1.1 Pointeri către pointeri și `const` {#2311-pointer-pointers-and-const}

Dacă îți amintești, declararea unui pointer în felul ăsta:

```c
int *const p;
```

înseamnă că nu-l poți modifica pe `p`. Dacă încerci `p++`, primești o eroare
la compilare.

Dar cum merge asta cu `int **` sau `int ***`? Unde se pune `const` și ce
înseamnă?

Hai să începem cu partea simplă. `const`-ul pus chiar lângă numele variabilei
se referă la variabila aia. Deci dacă vrei un `int***` pe care să nu-l poți
modifica, poți face așa:

```c
int ***const p;

p++;  // Not allowed
```

Dar aici lucrurile devin un pic ciudate.

Ce-ar fi dacă am avea situația asta:

```c numbers
int main(void)
{
    int x = 3490;
    int *const p = &x;
    int **q = &p;
}
```

Când compilez asta, primesc un avertisment:

```text
warning: initialization discards ‘const’ qualifier from pointer target type
    7 |     int **q = &p;
      |               ^
```

Ce se întâmplă? Compilatorul ne spune aici că aveam o variabilă care era
`const` și că atribuim valoarea ei unei alte variabile care nu e `const` în
același fel. „`const`-itatea” se pierde, ceea ce probabil nu e ce voiam să
facem.

Tipul lui `p` e `int *const p`, așa că `&p` e de tip `int *const *`. Iar noi
încercăm să-l atribuim lui `q`.

Dar `q` e `int **`! Un tip cu altă `const`-itate pe primul `*`! Așa că
primim un avertisment că `const`-ul din `int *const *`-ul lui `p` e ignorat și
aruncat.

Putem repara asta asigurându-ne că tipul lui `q` e cel puțin la fel de
`const` ca `p`.

```c
int x = 3490;
int *const p = &x;
int *const *q = &p;
```

Și acum suntem fericiți.

Am putea să-l facem pe `q` și mai `const`. Așa cum e mai sus, spunem: „`q` nu
e el însuși `const`, dar lucrul către care arată e `const`.” Dar i-am putea
face `const` pe amândoi:

```c
int x = 3490;
int *const p = &x;
int *const *const q = &p;  // More const!
```

Și asta merge, la fel. Acum nu mai putem modifica nici pe `q`, nici pointerul
către care arată `q`.

## 23.2 Valori pe mai mulți bytes {#232-multibyte-values}

Am cam făcut aluzie la asta în mai multe locuri până acum, dar e clar că nu
orice valoare poate fi păstrată într-un singur byte de memorie. Lucrurile
ocupă mai mulți bytes de memorie (dacă nu sunt `char`-uri). Poți afla câți
bytes folosind `sizeof`. Și poți afla care adresă din memorie e *primul* byte
al obiectului folosind operatorul obișnuit `&`, care returnează întotdeauna
adresa primului byte.

Și încă un lucru amuzant! Dacă parcurgi byte-urile oricărui obiect, obții
*reprezentarea obiectului* (object representation). Două lucruri cu aceeași
reprezentare a obiectului în memorie sunt egale.

Dacă vrei să parcurgi reprezentarea obiectului, ar trebui să o faci cu
pointeri către `unsigned char`.

Hai să facem propria noastră versiune de
[`memcpy()`](https://beej.us/guide/bgclr/html/split/stringref.html#man-memcpy)[^5]
care face exact asta:

```c
void *my_memcpy(void *dest, const void *src, size_t n)
{
    // Make local variables for src and dest, but of type unsigned char

    const unsigned char *s = src;
    unsigned char *d = dest;

    while (n-- > 0)   // For the given number of bytes
        *d++ = *s++;  // Copy source byte to dest byte

    // Most copy functions return a pointer to the dest as a convenience
    // to the caller

    return dest;
}
```

(Ai acolo și niște exemple bune de post-incrementare și post-decrementare de
studiat.)

E important de reținut că versiunea de mai sus e probabil mai puțin eficientă
decât cea care vine cu sistemul tău.

Dar îi poți da pointeri către orice și va copia obiectele alea. Pot fi
`int*`, `struct animal*` sau orice altceva.

Hai să facem încă un exemplu, care afișează byte-urile din reprezentarea
obiectului unui `struct`, ca să vedem dacă e vreun padding acolo și ce valori
are[^6].

```c numbers
#include <stdio.h>

struct foo {
    char a;
    int b;
};

int main(void)
{
    struct foo x = {0x12, 0x12345678};
    unsigned char *p = (unsigned char *)&x;

    for (size_t i = 0; i < sizeof x; i++) {
        printf("%02X\n", p[i]);
    }
}
```

Ce avem acolo e un `struct foo` construit în așa fel încât să încurajeze un
compilator să adauge bytes de padding (deși nu e obligat). Apoi luăm un
`unsigned char *` către primul byte al variabilei `x` de tip `struct foo`.

De acolo, tot ce trebuie să știm e `sizeof x` și putem parcurge în buclă
atâția bytes, afișând valorile (în hex, ca să fie mai simplu).

Când îl rulezi, obții la ieșire o grămadă de numere. Le-am adnotat mai jos ca
să arăt unde au fost păstrate valorile:

```text
12  | x.a == 0x12

AB  |
BF  | padding bytes with "random" value
26  |

78  | x.b == 0x12345678
56  |
34  |
12  |
```

Pe toate sistemele, `sizeof(char)` e 1, și vedem primul byte, în capul
ieșirii, ținând valoarea `0x12` pe care am pus-o acolo.

Apoi avem niște bytes de padding – la mine, ăștia variau de la o rulare la
alta.

În sfârșit, pe sistemul meu, `sizeof(int)` e 4, și putem vedea cei 4 bytes la
final. Observă că sunt aceiași bytes ca în valoarea hex `0x12345678`, dar,
ciudat, în ordine inversă[^7].

Deci asta a fost o mică privire sub capotă la byte-urile unei entități mai
complexe din memorie.

## 23.3 Pointerul `NULL` și zero {#233-the-null-pointer-and-zero}

Lucrurile astea pot fi folosite unul în locul altuia:

- `NULL`
- `0`
- `'\0'`
- `(void *)0`

Personal, folosesc întotdeauna `NULL` când mă refer la `NULL`, dar s-ar putea
să vezi din când în când și alte variante. Deși `'\0'` (un byte cu toți biții
pe zero) va ieși tot egal la comparație, e *ciudat* să-l compari cu un
pointer; ar trebui să compari `NULL` cu pointerul. (Desigur, de multe ori, când
prelucrezi string-uri, compari *lucrul către care arată pointerul* cu `'\0'`,
și asta e corect.)

`0` se numește *constanta pointer nul* (null pointer constant) și, când e
comparată cu un alt pointer sau atribuită unuia, e convertită într-un pointer
NULL de același tip.

## 23.4 Pointeri ca întregi {#234-pointers-as-integers}

Poți face cast de la pointeri la întregi și invers (fiindcă un pointer e doar
un index în memorie), dar probabil o să ai nevoie de asta doar dacă faci
chestii hardware de nivel jos. Rezultatele unor astfel de mașinațiuni sunt
definite de implementare, deci nu sunt portabile. Și se pot întâmpla
*lucruri ciudate*.

Totuși, C face o garanție: poți converti un pointer în tipul `uintptr_t` și
vei putea să-l convertești înapoi într-un pointer fără să pierzi vreo dată.

`uintptr_t` e definit în `<stdint.h>`[^8].

În plus, dacă ai chef să fii cu semn, poți folosi `intptr_t` cu același
efect.

## 23.5 Cast de la pointeri la alți pointeri {#235-casting-pointers-to-other-pointers}

Există o singură conversie sigură de pointeri:

1.  Conversia la `intptr_t` sau `uintptr_t`.
2.  Conversia la și de la `void*`.

DOUĂ! Două conversii sigure de pointeri.

3.  Conversia la și de la `char*` (sau `signed char*`/`unsigned char*`).

TREI! Trei conversii sigure!

4.  Conversia la și de la un pointer către un `struct` și un pointer către
    primul lui membru, și invers.

PATRU! Patru conversii sigure!

Dacă faci cast la un pointer de alt tip și apoi accesezi obiectul către care
arată, comportamentul e nedefinit din cauza unui lucru numit *strict
aliasing*.

*Aliasing*-ul simplu se referă la posibilitatea de a avea mai multe moduri de
a accesa același obiect. Punctele de acces sunt alias-uri unul pentru altul.

*Strict aliasing* spune că ai voie să accesezi un obiect doar prin pointeri
către *tipuri compatibile* cu acel obiect.

De exemplu, asta e sigur permis:

```c
int a = 1;
int *p = &a;
```

`p` e un pointer către un `int` și arată către un tip compatibil – adică
`int` – așa că suntem în regulă.

Dar ce urmează nu e bine, pentru că `int` și `float` nu sunt tipuri
compatibile:

```c
int a = 1;
float *p = (float *)&a;
```

Iată un program demonstrativ care face ceva aliasing. Ia o variabilă `v` de
tip `int32_t` și îi face alias printr-un pointer către un `struct words`.
`struct`-ul ăla are două `int16_t`-uri în el. Tipurile astea sunt
incompatibile, deci încălcăm regulile de strict aliasing. Compilatorul va
presupune că cei doi pointeri nu arată niciodată către același obiect… dar noi
facem în așa fel încât să arate. Ceea ce e urât din partea noastră.

Hai să vedem dacă putem strica ceva.

```c numbers
#include <stdio.h>
#include <stdint.h>

struct words {
    int16_t v[2];
};

void fun(int32_t *pv, struct words *pw)
{
    for (int i = 0; i < 5; i++) {
        (*pv)++;

        // Print the 32-bit value and the 16-bit values:

        printf("%x, %x-%x\n", *pv, pw->v[1], pw->v[0]);
    }
}

int main(void)
{
    int32_t v = 0x12345678;

    struct words *pw = (struct words *)&v;  // Violates strict aliasing

    fun(&v, pw);
}
```

Vezi cum îi dau lui `fun()` cei doi pointeri incompatibili? Unul dintre tipuri
e `int32_t*`, iar celălalt e `struct words*`.

Dar amândoi arată către același obiect: valoarea pe 32 de biți inițializată
cu `0x12345678`.

Deci dacă ne uităm la câmpurile din `struct words`, ar trebui să vedem cele
două jumătăți pe 16 biți ale numărului ăluia. Nu?

Iar în bucla din `fun()` incrementăm pointerul către `int32_t`. Atât. Dar
pentru că `struct`-ul arată către aceeași memorie, ar trebui și el să fie
actualizat la aceeași valoare.

Deci hai să-l rulăm și obținem asta, cu valoarea pe 32 de biți în stânga și
cele două bucăți pe 16 biți în dreapta. Ar trebui să se potrivească[^9]:

```text
12345679, 1234-5679
1234567a, 1234-567a
1234567b, 1234-567b
1234567c, 1234-567c
1234567d, 1234-567d
```

și se potrivesc… *PÂNĂ MÂINE!*

Hai să încercăm să-l compilăm cu GCC cu `-O3` și `-fstrict-aliasing`:

```text
12345679, 1234-5678
1234567a, 1234-5679
1234567b, 1234-567a
1234567c, 1234-567b
1234567d, 1234-567c
```

Sunt decalate cu unu! Dar arată către aceeași memorie! Cum se poate așa ceva?
Răspuns: e comportament nedefinit să faci aliasing pe memorie în felul ăsta.
*Orice e posibil*, doar că nu în sensul bun.

Dacă codul tău încalcă regulile de strict aliasing, faptul că merge sau nu
depinde de cum decide cineva să-l compileze. Și asta e nasol, pentru că nu ține
de tine. Doar dacă nu ești vreun fel de zeitate atotputernică.

Puțin probabil, scuze.

GCC poate fi forțat să nu folosească regulile de strict aliasing cu
`-fno-strict-aliasing`. Dacă compilezi programul demonstrativ de mai sus cu
`-O3` și flag-ul ăsta, ieșirea e cea așteptată.

În sfârșit, *type punning* înseamnă să folosești pointeri de tipuri diferite
ca să te uiți la aceleași date. Înainte de strict aliasing, genul ăsta de
chestii era destul de des întâlnit:

```c
int a = 0x12345678;
short b = *((short *)&a);   // Violates strict aliasing
```

Dacă vrei să faci type punning în mod (relativ) sigur, vezi secțiunea despre
[Uniuni și type punning](structs-ii-more-fun-with-structs.md#2091-unions-and-type-punning).

## 23.6 Diferențe de pointeri {#236-pointer-differences}

Cum știi din secțiunea despre aritmetica pointerilor, poți scădea un pointer
din altul[^10] ca să obții diferența dintre ei, în număr de elemente de array.

Acum, *tipul acelei diferențe* ține de implementare, deci poate varia de la
un sistem la altul.

Ca să fii mai portabil, poți păstra rezultatul într-o variabilă de tip
`ptrdiff_t`, definit în `<stddef.h>`.

```c
int cats[100];

int *f = cats + 20;
int *g = cats + 60;

ptrdiff_t d = g - f;  // difference is 40
```

Și îl poți afișa punând `t` în fața specificatorului de format pentru întregi:

```c
printf("%td\n", d);  // Print decimal: 40
printf("%tX\n", d);  // Print hex:     28
```

## 23.7 Pointeri către funcții {#237-pointers-to-functions}

Funcțiile sunt doar colecții de instrucțiuni mașină în memorie, așa că nu e
niciun motiv să nu putem obține un pointer către prima instrucțiune a funcției.

Și apoi s-o apelăm.

Asta poate fi util ca să dai unei funcții, ca argument, un pointer către o
altă funcție. Apoi a doua ar putea apela orice i s-a dat.

Partea mai complicată aici e totuși că C trebuie să știe tipul variabilei care
e pointerul către funcție.

Și chiar ar vrea să știe toate detaliile.

Ceva de genul „ăsta e un pointer către o funcție care primește două argumente
`int` și returnează `void`”.

Cum scrii toate astea ca să poți declara o variabilă?

Ei bine, se pare că arată foarte asemănător cu prototipul unei funcții, doar
că are niște paranteze în plus:

```c
// Declare p to be a pointer to a function.
// This function returns a float, and takes two ints as arguments.

float (*p)(int, int);
```

Mai observă că nu trebuie să dai nume parametrilor. Dar poți dacă vrei; sunt
pur și simplu ignorate.

```c
// Declare p to be a pointer to a function.
// This function returns a float, and takes two ints as arguments.

float (*p)(int a, int b);
```

Acum că știm cum să declarăm o variabilă, de unde știm ce să-i atribuim? Cum
obținem adresa unei funcții?

Se pare că există o scurtătură, la fel ca atunci când obții un pointer către un
array: poți să te referi pur și simplu la numele funcției, fără paranteze.
(Poți pune un `&` în fața lui dacă vrei, dar nu e necesar și nu e idiomatic.)

Odată ce ai un pointer către o funcție, o poți apela doar adăugând paranteze și
o listă de argumente.

Hai să facem un exemplu simplu în care practic îi fac un alias unei funcții,
setând un pointer către ea. Apoi o s-o apelăm.

Codul ăsta afișează `3490`:

```c numbers
#include <stdio.h>

void print_int(int n)
{
    printf("%d\n", n);
}

int main(void)
{
    // Assign p to point to print_int:

    void (*p)(int) = print_int;

    p(3490);          // Call print_int via the pointer
}
```

Observă cum tipul lui `p` reprezintă valoarea returnată și tipurile
parametrilor lui `print_int`. Trebuie să le reprezinte, altfel C se va plânge
de tipuri de pointeri incompatibile.

Încă un exemplu aici arată cum am putea da unei funcții, ca argument, un
pointer către o altă funcție.

O să scriem o funcție care primește câteva argumente întregi, plus un pointer
către o funcție care lucrează cu cele două argumente. Apoi afișează
rezultatul.

```c numbers
#include <stdio.h>

int add(int a, int b)
{
    return a + b;
}

int mult(int a, int b)
{
    return a * b;
}

void print_math(int (*op)(int, int), int x, int y)
{
    int result = op(x, y);

    printf("%d\n", result);
}

int main(void)
{
    print_math(add, 5, 7);   // 12
    print_math(mult, 5, 7);  // 35
}
```

Ia-ți un moment să digeri asta. Ideea e că îi vom da lui `print_math()` un
pointer către o funcție, iar ea va apela funcția aia ca să facă un calcul.

În felul ăsta putem schimba comportamentul lui `print_math()` dându-i o altă
funcție. Vezi că facem asta pe liniile 22-23, când îi dăm pointeri către
funcțiile `add` și, respectiv, `mult`.

Acum, pe linia 13, cred că suntem toți de acord că semnătura funcției
`print_math()` e ceva de văzut. Și, dacă-ți vine să crezi, asta e de fapt
destul de simplă în comparație cu alte lucruri pe care le poți construi[^11].

Dar hai s-o digerăm. Se pare că sunt doar trei parametri, dar sunt un pic
greu de văzut:

```c
//                      op             x      y
//              |-----------------|  |---|  |---|
void print_math(int (*op)(int, int), int x, int y)
```

Primul, `op`, e un pointer către o funcție care primește două `int`-uri ca
argumente și returnează un `int`. Asta se potrivește cu semnăturile atât ale
lui `add()`, cât și ale lui `mult()`.

Al doilea și al treilea, `x` și `y`, sunt doar parametri `int` obișnuiți.

Lasă-ți ochii să se plimbe încet și atent peste semnătură, în timp ce identifici
piesele care lucrează. Un lucru care îmi sare mereu în ochi e secvența
`(*op)(`, parantezele și asteriscul. Ăsta e semnul că e un pointer către o
funcție.

În sfârșit, întoarce-te la capitolul *Pointeri II* pentru un exemplu de
pointer către funcție [care folosește funcția încorporată
`qsort()`](pointers2.md#113-void-pointers).

[^1]: E ceva drac ascuns în detalii
    în cazul valorilor păstrate doar în registre, dar pentru ce ne trebuie aici
    putem ignora asta liniștiți. În plus, specificația C nu ia nicio poziție
    despre chestiile astea numite „registre”, în afară de cuvântul cheie
    `register`, a cărui descriere nu menționează registrele.

[^2]: E foarte probabil să obții
    alte numere pe calculatorul tău.

[^3]: Nu există absolut nimic în specificație
    care să spună că asta va merge mereu așa, dar se întâmplă să meargă așa pe
    sistemul meu.

[^4]: Chiar dacă `E` e `NULL`, se pare, în mod ciudat.

[^5]: <https://beej.us/guide/bgclr/html/split/stringref.html#man-memcpy>

[^6]: Compilatorul tău de C nu e obligat să adauge bytes de padding, iar
    valorile oricăror bytes de padding adăugați sunt nedeterminate.

[^7]: Asta variază în funcție
    de arhitectură, dar sistemul meu e *little endian*, ceea ce înseamnă că
    byte-ul cel mai puțin semnificativ al numărului e păstrat primul.
    Sistemele *big endian* vor avea `12` primul și `78` ultimul. Dar
    specificația nu impune nimic despre această reprezentare.

[^8]: E o funcționalitate opțională, deci s-ar
    putea să nu fie acolo – dar probabil e.

[^9]: Afișez valorile pe 16 biți
    inversate, pentru că sunt pe o mașină little-endian și așa e mai ușor de
    citit aici.

[^10]: Presupunând că arată către același obiect array.

[^11]: Limbajul de programare Go și-a luat inspirația pentru sintaxa
    declarațiilor de tip din opusul a ceea ce face C.
