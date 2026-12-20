# 17 Proiecte din mai multe fișiere {#17-multifile-projects}

Până acum ne-am uitat la programe de jucărie care, în mare parte, încap
într-un singur fișier. Dar programele C complexe sunt alcătuite din multe
fișiere, care sunt toate compilate și legate (linked) împreună într-un
singur executabil.

În capitolul ăsta vom arunca o privire peste câteva dintre tiparele și
practicile obișnuite pentru construirea proiectelor mai mari.

## 17.1 Include-uri și prototipuri de funcții {#171-includes-and-function-prototypes}

O situație foarte des întâlnită e că unele dintre funcțiile tale sunt
definite într-un fișier și vrei să le apelezi din altul.

De fapt, asta merge din prima, cu un avertisment… hai mai întâi să
încercăm, apoi să vedem care e modul corect de a scăpa de avertisment.

Ca să le compilezi, va trebui să specifici toate sursele în linia de
comandă:

```shell
# output file   source files
#     v            v
#   |----| |---------|
gcc -o foo foo.c bar.c
```

În exemplul ăsta, `foo.c` și `bar.c` sunt construite în executabilul
numit `foo`.

În aceste exemple, vom pune numele fișierului în primul comentariu din
sursă. Hai să ne uităm la fișierul sursă `bar.c`:

```c numbers
// File bar.c

int add(int x, int y)
{
    return x + y;
}
```

Și la fișierul `foo.c`, care conține `main`:

```c numbers
// File foo.c

#include <stdio.h>

int main(void)
{
    printf("%d\n", add(2, 3));  // 5!
}
```

Vezi cum din `main()` apelăm `add()` – dar `add()` e într-un fișier sursă
cu totul diferit! E în `bar.c`, în timp ce apelul către ea e în `foo.c`!

Dacă construim asta cu:

```shell
gcc -o foo foo.c bar.c
```

primim eroarea asta:

```text
error: implicit declaration of function 'add' is invalid in C99
```

(Sau s-ar putea să primești un avertisment. Pe care n-ar trebui să-l
ignori. Nu ignora niciodată avertismentele în C; rezolvă-le pe toate.)

Dacă îți amintești din [secțiunea despre
prototipuri](functions.md#42-function-prototypes), declarațiile implicite
sunt interzise în C-ul modern și nu există niciun motiv legitim să le
introduci în cod nou. Ar trebui s-o reparăm.

Ce înseamnă `implicit declaration` e că folosim o funcție, în cazul ăsta
`add()`, fără să-i spunem lui C nimic despre ea dinainte. C vrea să știe
ce returnează, ce tipuri primește ca argumente și lucruri de genul ăsta.

Am văzut mai devreme cum se repară asta cu un *prototip de funcție*.
Într-adevăr, dacă adăugăm unul în `foo.c` înainte de apel, totul merge
bine:

```c numbers
// File foo.c

#include <stdio.h>

int add(int, int);  // Add the prototype

int main(void)
{
    printf("%d\n", add(2, 3));  // 5!
}
```

Gata cu eroarea!

Dar e o bătaie de cap – să trebuiască să scrii prototipul de fiecare dată
când vrei să folosești o funcție. Adică am folosit `printf()` chiar acolo
și n-a fost nevoie să scriem un prototip; ce se întâmplă?

*De fapt, am inclus prototipul lui `printf()`*! E în fișierul `stdio.h`! Și
l-am inclus cu `#include`!

Putem face același lucru cu funcția noastră `add()`? Să-i facem un
prototip și să-l punem într-un fișier header?

Sigur!

Prin convenție, fișierele header din C au extensia `.h`. Și adesea, dar nu
întotdeauna, au același nume ca fișierul `.c` corespunzător. Așa că hai
să facem un fișier `bar.h` pentru fișierul nostru `bar.c` și să înfigem
prototipul în el:

```c numbers
// File bar.h

int add(int, int);
```

Iar acum hai să modificăm `foo.c` ca să includă acel fișier. Presupunând
că e în același director, îl includem între ghilimele duble (spre
deosebire de parantezele unghiulare):

```c numbers
// File foo.c

#include <stdio.h>

#include "bar.h"  // Include from current directory

int main(void)
{
    printf("%d\n", add(2, 3));  // 5!
}
```

Observă că nu mai avem prototipul în `foo.c` – l-am inclus din `bar.h`.
Acum *orice* fișier care vrea funcționalitatea `add()` poate pur și simplu
să facă `#include "bar.h"` ca s-o obțină, și nu trebuie să-ți faci griji
că trebuie să scrii prototipul funcției.

Cum probabil ai ghicit, `#include` include literalmente fișierul numit
*chiar acolo*, în codul tău sursă, exact ca și cum l-ai fi scris de mână.

Și construim și rulăm:

```shell
./foo
5
```

Într-adevăr, primim rezultatul lui $2+3$! Ura!

Dar nu deschide încă băutura preferată. Aproape am ajuns! Mai e doar o
bucată de cod standard (boilerplate) pe care trebuie s-o adăugăm.

## 17.2 Cum te descurci cu include-urile repetate {#172-dealing-with-repeated-includes}

Nu e ceva neobișnuit ca un fișier header să facă el însuși `#include` la
alte header-e necesare pentru funcționalitatea fișierelor C
corespunzătoare. Adică, de ce nu?

Și se poate să ai un header inclus cu `#include` de mai multe ori, din
locuri diferite. Poate că asta nu e nicio problemă, dar poate că ar
produce erori de compilare. Și nu putem controla din câte locuri i se face
`#include`!

Ba, mai rău, am putea ajunge într-o situație nebună în care header-ul
`a.h` include header-ul `b.h`, iar `b.h` include `a.h`! E un ciclu infinit
de `#include`!

Dacă încerci să construiești așa ceva, primești o eroare:

```text
error: #include nested depth 200 exceeds maximum of 200
```

Poate ar fi rezolvat ciclul la pasul 201…

Ce trebuie să facem e să ne asigurăm că, dacă un fișier e inclus o dată,
`#include`-urile următoare pentru acel fișier sunt ignorate.

**Ce urmează să facem e atât de des întâlnit încât ar trebui să-l faci
automat de fiecare dată când creezi un fișier header!**

Iar modul obișnuit de a face asta e cu o variabilă de preprocesor pe care o
setăm prima dată când facem `#include` la fișier. Apoi, la
`#include`-urile următoare, verificăm mai întâi ca variabila să nu fie
definită.

Pentru numele acelei variabile, e foarte obișnuit să iei numele fișierului
header, cum ar fi `bar.h`, să-l scrii cu majuscule și să înlocuiești
punctul cu un underscore: `BAR_H`.

Așa că pune o verificare chiar în vârful vârfului fișierului, unde vezi
dacă a fost deja inclus, iar dacă a fost, practic comentezi totul.

(Nu pune un underscore la început (pentru că un underscore la început
urmat de o majusculă e rezervat) și nici două underscore-uri la început
(pentru că și asta e rezervat).)

```c numbers
#ifndef BAR_H   // If BAR_H isn't defined...
#define BAR_H   // Define it (with no particular value)

// File bar.h

int add(int, int);

#endif          // End of the #ifndef BAR_H
```

Asta va face ca fișierul header să fie inclus o singură dată, indiferent
din câte locuri se încearcă `#include` la el.

## 17.3 `static` și `extern` {#173-static-and-extern}

Te poți referi la obiecte din alte fișiere cu `extern`.

Cu cuvântul cheie `static`, te poți asigura că variabilele și funcțiile din domeniul de vizibilitate de fișier *nu* sunt vizibile din alte fișiere sursă (chiar dacă se folosește `extern`).

Pentru mai multe informații, vezi secțiunile din carte despre
specificatorii de clasă de stocare
[`static`](types-iv-qualifiers-and-specifiers.md#1622-static) și
[`extern`](types-iv-qualifiers-and-specifiers.md#1623-extern).

## 17.4 Compilarea cu fișiere obiect {#174-compiling-with-object-files}

Asta nu face parte din specificație, dar e în proporție de 99,999% de
întâlnit în lumea C.

Poți compila fișierele C în reprezentări intermediare numite *fișiere
obiect* (object files). Acestea conțin codul mașină (adică 1-urile și
0-urile instrucțiunilor propriu-zise) care încă n-a fost construit într-un
executabil.

Fișierele obiect au în Windows extensia `.OBJ`; în sistemele de tip Unix,
au `.o`.

În gcc, putem construi câteva așa, cu flag-ul `-c` (doar compilare!):

```shell
gcc -c foo.c     # produces foo.o
gcc -c bar.c     # produces bar.o
```

Iar apoi le putem *lega* (link) împreună într-un singur executabil:

```shell
gcc -o foo foo.o bar.o
```

*Voilà*, am produs un executabil `foo` din cele două fișiere obiect.

Dar te gândești: de ce să ne mai obosim? N-am putea pur și simplu:

```shell
gcc -o foo foo.c bar.c
```

și să împușcăm doi [boids](https://en.wikipedia.org/wiki/Boids)[^1] (în
loc de iepuri) dintr-un foc?

Pentru programe mici, e în regulă. Eu fac asta tot timpul.

Dar pentru programe mai mari, putem profita de faptul că compilarea din
sursă în fișiere obiect e relativ lentă, iar legarea unei grămezi de
fișiere obiect e relativ rapidă.

Asta se vede foarte bine cu utilitarul `make`, care reconstruiește doar
sursele mai noi decât rezultatele lor.

Să zicem că ai o mie de fișiere C. Ai putea să le compilezi pe toate în
fișiere obiect, la început (încet), iar apoi să combini toate acele
fișiere obiect într-un executabil (rapid).

Acum să zicem că ai modificat doar unul dintre acele fișiere sursă C –
și aici e magia: *trebuie să reconstruiești doar acel fișier obiect,
pentru acel fișier sursă*! Iar apoi reconstruiești executabilul (rapid).
Toate celelalte fișiere C nu trebuie atinse.

Cu alte cuvinte, reconstruind doar fișierele obiect de care e nevoie,
reducem radical timpii de compilare. (Doar dacă, desigur, nu faci un build
„curat”, caz în care toate fișierele obiect trebuie create.)

[^1]: <https://en.wikipedia.org/wiki/Boids>
