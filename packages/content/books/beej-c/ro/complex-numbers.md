# 36 Numere complexe {#36-complex-numbers}

O mică introducere în [numerele complexe](https://en.wikipedia.org/wiki/Complex_number)[^1],
furată direct de pe Wikipedia:

> Un **număr complex** e un număr care poate fi scris sub forma $a+bi$, unde
> $a$ și $b$ sunt numere reale \[adică tipuri cu virgulă mobilă în C\], iar
> $i$ reprezintă unitatea imaginară, care satisface ecuația $i^2=−1$.
> Pentru că niciun număr real nu satisface ecuația asta, $i$ e numit număr
> imaginar. Pentru numărul complex $a+bi$, $a$ e numit **partea reală**, iar
> $b$ e numit **partea imaginară**.

Dar până aici merg. Vom presupune că, dacă citești capitolul ăsta, știi ce
e un număr complex și ce vrei să faci cu ele.

Și tot ce trebuie să acoperim sunt facilitățile pe care ți le dă C pentru
asta.

Se pare însă că suportul pentru numere complexe într-un compilator e o
funcționalitate *opțională*. Nu toate compilatoarele conforme pot face asta.
Iar cele care pot o fac, poate, în diverse grade de completitudine.

Poți testa dacă sistemul tău are suport pentru numere complexe cu:

```c
#ifdef __STDC_NO_COMPLEX__
#error Complex numbers not supported!
#endif
```

Mai mult, există un macro care arată respectarea standardului ISO 60559
(IEEE 754) pentru calculul în virgulă mobilă cu numere complexe, precum și
prezența tipului `_Imaginary`.

```c
#if __STDC_IEC_559_COMPLEX__ != 1
#error Need IEC 60559 complex support!
#endif
```

Mai multe detalii despre asta sunt explicate în Anexa G din specificația C11.

## 36.1 Tipuri complexe {#361-complex-types}

Ca să folosești numere complexe, fă `#include <complex.h>`.

Cu asta, primești cel puțin două tipuri:

```c
_Complex
complex
```

Amândouă înseamnă același lucru, așa că poți la fel de bine să-l folosești
pe cel mai arătos, `complex`.

Primești și niște tipuri pentru numere imaginare, dacă implementarea ta e
conformă cu IEC 60559:

```c
_Imaginary
imaginary
```

Și astea înseamnă amândouă același lucru, așa că poți la fel de bine să-l
folosești pe cel mai arătos, `imaginary`.

Primești și valori pentru numărul imaginar $i$ însuși:

```c
I
_Complex_I
_Imaginary_I
```

Macro-ul `I` e setat la `_Imaginary_I` (dacă e disponibil) sau la
`_Complex_I`. Așa că folosește pur și simplu `I` pentru numărul imaginar.

O paranteză: am spus că, dacă un compilator are `__STDC_IEC_559_COMPLEX__`
setat la `1`, trebuie să suporte tipurile `_Imaginary` ca să fie conform.
Așa înțeleg eu specificația. Totuși, nu știu niciun compilator care să
suporte efectiv `_Imaginary`, deși au `__STDC_IEC_559_COMPLEX__` setat. Așa
că o să scriu aici niște cod cu tipul ăsta pe care n-am cum să-l testez.
Scuze!

OK, deci acum știm că există un tip `complex`. Cum îl folosim?

## 36.2 Cum atribui numere complexe {#362-assigning-complex-numbers}

Cum numărul complex are o parte reală și una imaginară, dar amândouă se
bazează pe numere cu virgulă mobilă ca să stocheze valori, trebuie să-i
spunem lui C și ce precizie să folosească pentru părțile astea ale numărului
complex.

Facem asta pur și simplu lipind un `float`, `double` sau `long double` de
`complex`, fie înainte, fie după el.

Hai să definim un număr complex care folosește `float` pentru componentele
lui:

```c
float complex c;   // Spec prefers this way
complex float c;   // Same thing--order doesn't matter
```

Bun, asta e grozav pentru declarații, dar cum le inițializăm sau cum le
atribuim valori?

Se pare că putem folosi o notație destul de naturală. Exemplu!

```c
double complex x = 5 + 2*I;
double complex y = 10 + 3*I;
```

Pentru $5+2i$, respectiv $10+3i$.

## 36.3 Cum construiești, desfaci și afișezi {#363-constructing-deconstructing-and-printing}

Ne apropiem…

Am văzut deja un mod de a scrie un număr complex:

```c
double complex x = 5 + 2*I;
```

Nu e nicio problemă nici dacă folosești alte numere cu virgulă mobilă ca
să-l construiești:

```c
double a = 5;
double b = 2;
double complex x = a + b*I;
```

Există și un set de macro-uri care te ajută să le construiești. Codul de mai
sus ar putea fi scris cu macro-ul `CMPLX()`, cam așa:

```c
double complex x = CMPLX(5, 2);
```

Din câte am putut afla din cercetările mele, astea sunt *aproape*
echivalente:

```c
double complex x = 5 + 2*I;
double complex x = CMPLX(5, 2);
```

Dar macro-ul `CMPLX()` va trata corect de fiecare dată zerourile negative
din partea imaginară, pe când celălalt mod s-ar putea să le transforme în
zerouri pozitive. Așa *cred*[^2]. Asta pare să însemne că, dacă există vreo
șansă ca partea imaginară să fie zero, ar trebui să folosești macro-ul… dar
cineva ar trebui să mă corecteze dacă greșesc!

Macro-ul `CMPLX()` lucrează cu tipuri `double`. Mai sunt două macro-uri,
pentru `float` și `long double`: `CMPLXF()` și `CMPLXL()`. (Sufixele astea
„f” și „l” apar la practic toate funcțiile legate de numere complexe.)

Acum hai să încercăm invers: dacă avem un număr complex, cum îl desfacem în
partea lui reală și cea imaginară?

Aici avem câteva funcții care extrag partea reală și cea imaginară din număr:
`creal()` și `cimag()`:

```c
double complex x = 5 + 2*I;
double complex y = 10 + 3*I;

printf("x = %f + %fi\n", creal(x), cimag(x));
printf("y = %f + %fi\n", creal(y), cimag(y));
```

pentru ieșirea:

```text
x = 5.000000 + 2.000000i
y = 10.000000 + 3.000000i
```

Reține că `i`-ul pe care îl am în string-ul de format al lui `printf()` e un
`i` literal care se afișează – nu face parte din specificatorul de format.
Ambele valori returnate de `creal()` și `cimag()` sunt `double`.

Și, ca de obicei, există variante `float` și `long double` ale funcțiilor
astea: `crealf()`, `cimagf()`, `creall()` și `cimagl()`.

## 36.4 Aritmetică și comparații cu numere complexe {#364-complex-arithmetic-and-comparisons}

Poți face operații aritmetice cu numere complexe, deși felul în care
funcționează asta matematic depășește scopul ghidului.

```c numbers
#include <stdio.h>
#include <complex.h>

int main(void)
{
    double complex x = 1 + 2*I;
    double complex y = 3 + 4*I;
    double complex z;

    z = x + y;
    printf("x + y = %f + %fi\n", creal(z), cimag(z));

    z = x - y;
    printf("x - y = %f + %fi\n", creal(z), cimag(z));

    z = x * y;
    printf("x * y = %f + %fi\n", creal(z), cimag(z));

    z = x / y;
    printf("x / y = %f + %fi\n", creal(z), cimag(z));
}
```

cu rezultatul:

```text
x + y = 4.000000 + 6.000000i
x - y = -2.000000 + -2.000000i
x * y = -5.000000 + 10.000000i
x / y = 0.440000 + 0.080000i
```

Poți și să compari două numere complexe ca să vezi dacă sunt egale (sau
diferite):

```c numbers
#include <stdio.h>
#include <complex.h>

int main(void)
{
    double complex x = 1 + 2*I;
    double complex y = 3 + 4*I;

    printf("x == y = %d\n", x == y);  // 0
    printf("x != y = %d\n", x != y);  // 1
}
```

cu ieșirea:

```text
x == y = 0
x != y = 1
```

Sunt egale dacă ambele componente sunt egale. Reține că, la fel ca la tot ce
ține de virgulă mobilă, ar putea fi egale dacă sunt suficient de apropiate,
din cauza erorilor de rotunjire[^3].

## 36.5 Matematică complexă {#365-complex-math}

Dar stai! Mai e ceva în afară de simpla aritmetică complexă!

Iată un tabel rezumat cu toate funcțiile matematice pe care le ai la
dispoziție pentru numere complexe.

O să dau doar versiunea `double` a fiecărei funcții, dar pentru toate există
o versiune `float`, pe care o obții adăugând `f` la numele funcției, și o
versiune `long double`, pe care o obții adăugând `l`.

De exemplu, funcția `cabs()`, care calculează valoarea absolută a unui număr
complex, are și variantele `cabsf()` și `cabsl()`. Le omit, ca să fiu scurt.

### 36.5.1 Funcții trigonometrice {#3651-trigonometry-functions}

| Funcție | Descriere |
| --- | --- |
| `ccos()` | Cosinus |
| `csin()` | Sinus |
| `ctan()` | Tangentă |
| `cacos()` | Arccosinus |
| `casin()` | Arcsinus |
| `catan()` | Joacă *Settlers of Catan* |
| `ccosh()` | Cosinus hiperbolic |
| `csinh()` | Sinus hiperbolic |
| `ctanh()` | Tangentă hiperbolică |
| `cacosh()` | Arccosinus hiperbolic |
| `casinh()` | Arcsinus hiperbolic |
| `catanh()` | Arctangentă hiperbolică |

### 36.5.2 Funcții exponențiale și logaritmice {#3652-exponential-and-logarithmic-functions}

| Funcție | Descriere |
| --- | --- |
| `cexp()` | Exponențiala în baza $e$ |
| `clog()` | Logaritmul natural (în baza $e$) |

### 36.5.3 Funcții de putere și valoare absolută {#3653-power-and-absolute-value-functions}

| Funcție | Descriere |
| --- | --- |
| `cabs()` | Valoarea absolută |
| `cpow()` | Putere |
| `csqrt()` | Rădăcina pătrată |

### 36.5.4 Funcții de manipulare {#3654-manipulation-functions}

| Funcție | Descriere |
| --- | --- |
| `creal()` | Returnează partea reală |
| `cimag()` | Returnează partea imaginară |
| `CMPLX()` | Construiește un număr complex |
| `carg()` | Argumentul/unghiul de fază |
| `conj()` | Conjugatul[^4] |
| `cproj()` | Proiecția pe sfera Riemann |

[^1]: <https://en.wikipedia.org/wiki/Complex_number>

[^2]: Pe asta a fost mai greu de documentat, și primesc orice informații în
    plus mi-ar putea da cineva. `I` ar putea fi definit ca `_Complex_I` sau
    `_Imaginary_I`, dacă cel din urmă există. `_Imaginary_I` va trata
    zerourile cu semn, dar `_Complex_I` s-ar *putea* să nu. Asta are
    implicații cu tăieturile de ramură (branch cuts) și alte chestii
    complex-numerice-matematice. Poate. Se vede că ies serios din zona mea?
    În orice caz, macro-urile `CMPLX()` se comportă ca și cum `I` ar fi
    definit ca `_Imaginary_I`, cu zerouri cu semn, chiar dacă `_Imaginary_I`
    nu există pe sistem.

[^3]: Simplitatea afirmației ăsteia nu face dreptate cantității incredibile
    de muncă pe care o presupune simpla înțelegere a felului în care
    funcționează de fapt virgula mobilă.
    <https://randomascii.wordpress.com/2012/02/25/comparing-floating-point-numbers-2012-edition/>

[^4]: Ciudat, e singura care nu începe cu un `c` în plus în față.
