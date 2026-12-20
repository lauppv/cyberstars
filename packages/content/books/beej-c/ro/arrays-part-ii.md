# 33 Array-uri II {#33-arrays-part-ii}

În capitolul ăsta o să trecem prin câteva lucruri diverse în plus despre
array-uri.

- Calificatori de tip la parametrii array
- Cuvântul cheie `static` la parametrii array
- Inițializări parțiale ale array-urilor multidimensionale

Nu se văd foarte des, dar o să aruncăm o privire la ele, pentru că fac parte din
specificația mai nouă.

## 33.1 Calificatori de tip pentru array-uri în listele de parametri {#331-type-qualifiers-for-arrays-in-parameter-lists}

Dacă îți amintești de mai devreme, următoarele două lucruri sunt echivalente în
listele de parametri ale funcțiilor:

```c
int func(int *p) {...}
int func(int p[]) {...}
```

Și poate îți amintești și că poți adăuga calificatori de tip unei variabile
pointer, așa:

```c
int *const p;
int *volatile p;
int *const volatile p;
// etc.
```

Dar cum facem asta când folosim notația de array în lista ta de parametri?

Se pare că merg între paranteze drepte. Și poți pune după ele numărul opțional
de elemente. Următoarele două linii sunt echivalente:

```c
int func(int *const volatile p) {...}
int func(int p[const volatile]) {...}
int func(int p[const volatile 10]) {...}
```

Dacă ai un array multidimensional, trebuie să pui calificatorii de tip în prima
pereche de paranteze drepte.

## 33.2 `static` pentru array-uri în listele de parametri {#332-static-for-arrays-in-parameter-lists}

La fel, poți folosi cuvântul cheie static în array-ul dintr-o listă de
parametri.

E ceva ce n-am văzut niciodată în practică. E urmat **întotdeauna** de o
dimensiune:

```c
int func(int p[static 4]) {...}
```

În exemplul de mai sus, asta înseamnă că compilatorul o să presupună că orice
array dai funcției va avea *cel puțin* 4 elemente.

Orice altceva e comportament nedefinit.

```c
int func(int p[static 4]) {...}

int main(void)
{
    int a[] = {11, 22, 33, 44};
    int b[] = {11, 22, 33, 44, 55};
    int c[] = {11, 22};

    func(a);  // OK! a is 4 elements, the minimum
    func(b);  // OK! b is at least 4 elements
    func(c);  // Undefined behavior! c is under 4 elements!
}
```

Practic, asta stabilește mărimea minimă pe care o poate avea array-ul.

Notă importantă: nu există nimic în compilator care să te oprească să dai un
array mai mic. Compilatorul probabil n-o să-ți dea niciun avertisment și n-o să
detecteze asta nici la rulare.

Punând `static` acolo, spui: „Îți PROMIT cu jurământ dublu și secret (double
secret PROMISE) că n-o să dau niciodată un array mai mic decât ăsta.” Iar
compilatorul zice: „Da, bine” și are încredere că n-o să faci asta.

Iar apoi compilatorul poate face anumite optimizări ale codului, liniștit că tu,
programatorul, o să faci mereu ce trebuie.

## 33.3 Inițializări echivalente {#333-equivalent-initializers}

C e un pic, cum să zicem, *flexibil* când vine vorba de inițializarea
array-urilor.

Am văzut deja o parte din asta, când toate valorile lipsă sunt înlocuite cu zero.

De exemplu, putem inițializa un array de 5 elemente la `1,2,0,0,0` cu asta:

```c
int a[5] = {1, 2};
```

Sau putem seta un array complet la zero cu:

```c
int a[5] = {0};
```

Dar lucrurile devin interesante când inițializăm array-uri multidimensionale.

Hai să facem un array cu 3 rânduri și 2 coloane:

```c
int a[3][2];
```

Hai să scriem niște cod care să-l inițializeze și să afișeze rezultatul:

```c
#include <stdio.h>

int main(void)
{
    int a[3][2] = {
        {1, 2},
        {3, 4},
        {5, 6}
    };

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 2; col++)
            printf("%d ", a[row][col]);
        printf("\n");
    }
}
```

Iar când îl rulăm, obținem ce ne așteptam:

```text
1 2
3 4
5 6
```

Hai să lăsăm deoparte câteva dintre elementele inițializării și să vedem că sunt
setate la zero:

```c
    int a[3][2] = {
        {1, 2},
        {3},    // Left off the 4!
        {5, 6}
    };
```

ceea ce produce:

```text
1 2
3 0
5 6
```

Acum hai să lăsăm deoparte tot elementul din mijloc:

```c
    int a[3][2] = {
        {1, 2},
        // {3, 4},   // Just cut this whole thing out
        {5, 6}
    };
```

Iar acum obținem asta, care s-ar putea să nu fie ce te aștepți:

```text
1 2
5 6
0 0
```

Dar, dacă te oprești să te gândești, am dat inițializări doar pentru două
rânduri, așa că ele au fost folosite pentru primele două rânduri. Iar elementele
rămase au fost inițializate la zero.

Până aici, toate bune. În general, dacă lăsăm deoparte părți din inițializare,
compilatorul setează elementele corespunzătoare la `0`.

Dar hai s-o luăm *razna*.

```c
    int a[3][2] = { 1, 2, 3, 4, 5, 6 };
```

Poftim—? Ăsta e un array 2D, dar are doar o inițializare 1D!

Se pare că e legal (deși GCC o să dea un avertisment pentru asta dacă ai
activate avertismentele potrivite).

Practic, ce face e că începe să umple elementele de pe rândul 0, apoi de pe
rândul 1, apoi de pe rândul 2, de la stânga la dreapta.

Așa că, atunci când afișăm, afișează în ordine:

```text
1 2
3 4
5 6
```

Dacă lăsăm unele deoparte:

```c
    int a[3][2] = { 1, 2, 3 };
```

se umplu cu `0`:

```text
1 2
3 0
0 0
```

Deci, dacă vrei să umpli tot array-ul cu `0`, atunci dă-i drumul:

```c
    int a[3][2] = {0};
```

Dar recomandarea mea e: dacă ai un array 2D, folosește o inițializare 2D. Pur și
simplu face codul mai ușor de citit. (Cu excepția inițializării întregului array
cu `0`, caz în care e idiomatic să folosești `{0}`, indiferent de dimensiunea
array-ului.)
