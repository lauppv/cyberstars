# 32 Tipuri V: literali compuși și selecții generice {#32-types-part-v-compound-literals-and-generic-selections}

Ăsta e ultimul capitol despre tipuri! O să vorbim despre două lucruri:

- Cum poți avea obiecte „anonime”, fără nume, și la ce sunt utile.
- Cum generezi cod care depinde de tip.

Nu prea au legătură între ele, dar nici nu merită fiecare un capitol separat.
Așa că le-am înghesuit aici, ca un rebel!

## 32.1 Literali compuși {#321-compound-literals}

E o funcționalitate simpatică a limbajului, care îți permite să creezi din mers
un obiect de un anumit tip fără să-l atribui vreodată unei variabile. Poți face
tipuri simple, array-uri, `struct`-uri, ce vrei tu.

Una dintre principalele utilizări e să dai argumente complexe funcțiilor când nu
vrei să faci o variabilă temporară care să țină valoarea.

Un literal compus îl creezi punând numele tipului între paranteze și apoi o listă
de inițializare după el. De exemplu, un array fără nume de `int`-uri ar putea
arăta așa:

```c
(int []){1,2,3,4}
```

Acum, linia asta de cod nu face nimic de una singură. Creează un array fără nume
de 4 `int`-uri și apoi îl aruncă fără să-l folosească.

Am putea folosi un pointer ca să păstrăm o referință la array…

```c
int *p = (int []){1 ,2 ,3 ,4};

printf("%d\n", p[1]);  // 2
```

Dar asta pare un mod cam lung de a avea un array. Adică, puteam face pur și
simplu asta[^1]:

```c
int p[] = {1, 2, 3, 4};

printf("%d\n", p[1]);  // 2
```

Așa că hai să ne uităm la un exemplu mai util.

### 32.1.1 Cum dai obiecte fără nume funcțiilor {#3211-passing-unnamed-objects-to-functions}

Să zicem că avem o funcție care adună elementele unui array de `int`-uri:

```c
int sum(int p[], int count)
{
    int total = 0;

    for (int i = 0; i < count; i++)
        total += p[i];

    return total;
}
```

Dacă am vrea s-o apelăm, în mod normal ar trebui să facem ceva de genul ăsta,
declarând un array și punând valori în el ca să-l dăm funcției:

```c
int a[] = {1, 2, 3, 4};

int s = sum(a, 4);
```

Dar obiectele fără nume ne dau un mod de a sări peste variabilă, dându-l direct
(numele parametrilor sunt scrise deasupra). Uite – o să înlocuim variabila `a` cu
un array fără nume pe care îl dăm ca prim argument:

```c
//                   p[]         count
//           |-----------------|  |
int s = sum((int []){1, 2, 3, 4}, 4);
```

Destul de elegant!

### 32.1.2 `struct`-uri fără nume {#3212-unnamed-structs}

Putem face ceva asemănător cu `struct`-urile.

Mai întâi, hai să facem lucrurile fără obiecte fără nume. O să definim un
`struct` care să țină niște coordonate `x`/`y`. Apoi o să definim unul, dând
valori în inițializarea lui. În final, o să-l dăm unei funcții care afișează
valorile:

```c numbers
#include <stdio.h>

struct coord {
    int x, y;
};

void print_coord(struct coord c)
{
    printf("%d, %d\n", c.x, c.y);
}

int main(void)
{
    struct coord t = {.x=10, .y=20};

    print_coord(t);   // prints "10, 20"
}
```

Destul de simplu?

Hai să-l modificăm ca să folosim un obiect fără nume în locul variabilei `t` pe
care o dăm lui `print_coord()`.

O să-l scoatem pur și simplu pe `t` de acolo și o să-l înlocuim cu un `struct`
fără nume:

```c numbers=7
    //struct coord t = {.x=10, .y=20};

    print_coord((struct coord){.x=10, .y=20});   // prints "10, 20"
```

Tot merge!

### 32.1.3 Pointeri către obiecte fără nume {#3213-pointers-to-unnamed-objects}

Poate ai observat în ultimul exemplu că, deși foloseam un `struct`, îi dădeam lui
`print_coord()` o copie a `struct`-ului, nu un pointer către `struct`.

Se pare că putem lua pur și simplu adresa unui obiect fără nume cu `&`, ca
întotdeauna.

Asta pentru că, în general, dacă un operator ar fi mers pe o variabilă de tipul
ăla, îl poți folosi și pe un obiect fără nume de tipul ăla.

Hai să modificăm codul de mai sus ca să dăm un pointer către un obiect fără nume

```c numbers
#include <stdio.h>

struct coord {
    int x, y;
};

void print_coord(struct coord *c)
{
    printf("%d, %d\n", c->x, c->y);
}

int main(void)
{
    //     Note the &
    //          |
    print_coord(&(struct coord){.x=10, .y=20});   // prints "10, 20"
}
```

În plus, ăsta poate fi un mod drăguț de a da chiar și pointeri către obiecte
simple:

```c
// Pass a pointer to an int with value 3490
foo(&(int){3490});
```

Simplu ca bună ziua.

### 32.1.4 Obiectele fără nume și domeniul de vizibilitate {#3214-unnamed-objects-and-scope}

Durata de viață a unui obiect fără nume se termină la sfârșitul domeniului lui de
vizibilitate. Cel mai tare te poate mușca asta dacă faci un obiect fără nume nou,
iei un pointer către el și apoi ieși din domeniul de vizibilitate al obiectului.
În cazul ăsta, pointerul se va referi la un obiect mort.

Deci asta e comportament nedefinit:

```c
int *p;

{
    p = &(int){10};
}

printf("%d\n", *p);  // INVALID: The (int){10} fell out of scope
```

La fel, nu poți returna dintr-o funcție un pointer către un obiect fără nume.
Obiectul e dealocat când iese din domeniul de vizibilitate:

```c numbers
#include <stdio.h>

int *get3490(void)
{
    // Don't do this
    return &(int){3490};
}

int main(void)
{
    printf("%d\n", *get3490());  // INVALID: (int){3490} fell out of scope
}
```

Gândește-te pur și simplu la domeniul lor de vizibilitate ca la cel al unei
variabile locale obișnuite. Nici pointer către o variabilă locală nu poți
returna.

### 32.1.5 Un exemplu prostuț de obiect fără nume {#3215-silly-unnamed-object-example}

Poți pune orice tip acolo și să faci un obiect fără nume.

De exemplu, astea sunt practic echivalente:

```c
int x = 3490;

printf("%d\n", x);               // 3490 (variable)
printf("%d\n", 3490);            // 3490 (constant)
printf("%d\n", (int){3490});     // 3490 (unnamed object)
```

Ultimul e fără nume, dar e prostuț. Mai bine faci varianta simplă de pe linia
de dinainte.

Dar sper că asta lămurește un pic mai bine sintaxa.

## 32.2 Selecții generice {#322-generic-selections}

E o expresie care îți permite să alegi bucăți diferite de cod în funcție de
*tipul* primului argument al expresiei.

O să ne uităm la un exemplu imediat, dar e important să știi că asta e procesată
la compilare, *nu la rulare*. Nu se face nicio analiză la rulare aici.

Expresia începe cu `_Generic`, funcționează cam ca un `switch` și primește cel
puțin două argumente.

Primul argument e o expresie (sau o variabilă[^2]) care are un *tip*. Toate
expresiile au un tip. Restul argumentelor lui `_Generic` sunt cazurile cu ce să
se pună în locul rezultatului expresiei dacă primul argument e de tipul ăla.

Poftim? (Wat?)

Hai să încercăm și să vedem.

```c numbers
#include <stdio.h>

int main(void)
{
    int i;
    float f;
    char c;

    char *s = _Generic(i,
                    int: "that variable is an int",
                    float: "that variable is a float",
                    default: "that variable is some type"
                );

    printf("%s\n", s);
}
```

Uită-te la expresia `_Generic` care începe pe linia 9.

Când compilatorul o vede, se uită la tipul primului argument. (În exemplul ăsta,
tipul variabilei `i`.) Apoi caută printre cazuri ceva de tipul ăla. Și apoi pune
argumentul în locul întregii expresii `_Generic`.

În cazul ăsta, `i` e un `int`, deci se potrivește cu cazul ăla. Apoi string-ul e
pus în locul expresiei. Așa că linia devine asta când o vede compilatorul:

```c
    char *s = "that variable is an int";
```

Dacă compilatorul nu găsește o potrivire de tip în `_Generic`, caută cazul
opțional `default` și îl folosește pe ăla.

Dacă nu găsește o potrivire de tip și nu există `default`, o să primești o eroare
de compilare. Prima expresie **trebuie** să se potrivească cu unul dintre tipuri
sau cu `default`.

Pentru că e incomod să scrii `_Generic` iar și iar, e folosit des ca să faci
corpul unui macro care poate fi refolosit ușor, de câte ori vrei.

Hai să facem un macro `TYPESTR(x)` care primește un argument și returnează un
string cu tipul argumentului.

Deci `TYPESTR(1)` va returna string-ul `"int"`, de exemplu.

Hai să-l facem:

```c
#include <stdio.h>

#define TYPESTR(x) _Generic((x), \
                        int: "int", \
                        long: "long", \
                        float: "float", \
                        double: "double", \
                        default: "something else")

int main(void)
{
    int i;
    long l;
    float f;
    double d;
    char c;

    printf("i is type %s\n", TYPESTR(i));
    printf("l is type %s\n", TYPESTR(l));
    printf("f is type %s\n", TYPESTR(f));
    printf("d is type %s\n", TYPESTR(d));
    printf("c is type %s\n", TYPESTR(c));
}
```

Asta afișează:

```text
i is type int
l is type long
f is type float
d is type double
c is type something else
```

Ceea ce n-ar trebui să te surprindă, pentru că, cum am zis, codul din `main()` e
înlocuit cu următorul când e compilat:

```c
    printf("i is type %s\n", "int");
    printf("l is type %s\n", "long");
    printf("f is type %s\n", "float");
    printf("d is type %s\n", "double");
    printf("c is type %s\n", "something else");
```

Și exact asta e ieșirea pe care o vedem.

Hai să mai facem unul. Am inclus aici niște macro-uri, astfel încât, când rulezi:

```c
int i = 10;
char *s = "Foo!";

PRINT_VAL(i);
PRINT_VAL(s);
```

primești ieșirea:

```text
i = 10
s = Foo!
```

O să trebuiască să folosim niște magie cu macro-uri ca să facem asta.

```c numbers
#include <stdio.h>
#include <string.h>

// Macro that gives back a format specifier for a type
#define FMTSPEC(x) _Generic((x), \
                        int: "%d", \
                        long: "%ld", \
                        float: "%f", \
                        double: "%f", \
                        char *: "%s")
                        // TODO: add more types
                        
// Macro that prints a variable in the form "name = value"
#define PRINT_VAL(x) do { \
    char fmt[512]; \
    snprintf(fmt, sizeof fmt, #x " = %s\n", FMTSPEC(x)); \
    printf(fmt, (x)); \
} while(0)

int main(void)
{
    int i = 10;
    float f = 3.14159;
    char *s = "Hello, world!";

    PRINT_VAL(i);
    PRINT_VAL(f);
    PRINT_VAL(s);
}
```

pentru ieșirea:

```text
i = 10
f = 3.141590
s = Hello, world!
```

Am fi putut înghesui totul într-un singur macro mare, dar l-am spart în două ca
să nu-ți sângereze ochii.

[^1]: Ceea ce nu e chiar același lucru, pentru că e un
    array, nu un pointer către un `int`.

[^2]: O variabilă folosită aici
    *este* o expresie.
