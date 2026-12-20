# 3 Variabile și instrucțiuni {#3-variables-and-statements}

> *„E nevoie de tot felul de oameni ca să facă o lume, nu-i așa, Părinte?”*  
> *„Așa e, fiule, așa e.”*
>
> —Căpitanul pirat Thomas Bartholomew Red către Părinte, Pirates

Sigur că pot fi o grămadă de chestii într-un program C.

Da.

Și, din diverse motive, ne va fi mai ușor tuturor dacă clasificăm câteva
dintre tipurile de lucruri pe care le poți găsi într-un program, ca să fie
clar despre ce vorbim.

## 3.1 Variabile {#31-variables}

Se spune că „variabilele conțin valori”. Dar un alt mod de a gândi e că o
variabilă e un nume pe care îl poate citi un om și care se referă la niște
date din memorie.

O să ne oprim o secundă aici și o să aruncăm o privire în gaura de iepure
care sunt pointerii. Nu-ți face griji.

Poți să-ți imaginezi memoria ca pe un array mare de bytes[^1]. Datele sunt
stocate în acest „array”[^2]. Dacă un număr e mai mare decât un singur
byte, e stocat în mai mulți bytes. Pentru că memoria e ca un array,
fiecare byte de memorie poate fi accesat prin indexul lui. Acest index în
memorie se mai numește *adresă*, *locație* sau *pointer*.

Când ai o variabilă în C, valoarea acelei variabile se află în memorie
*undeva*, la o anumită adresă. Evident. Până la urmă, unde altundeva ar
fi? Dar e o bătaie de cap să te referi la o valoare prin adresa ei
numerică, așa că îi dăm în schimb un nume, iar asta e variabila.

Motivul pentru care aduc vorba despre toate astea e dublu:

1.  Va fi mai ușor să înțelegi variabilele pointer mai târziu – sunt
    variabile care conțin adresa altor variabile!
2.  De asemenea, va fi mai ușor să înțelegi pointerii mai târziu.

Deci o variabilă e un nume pentru niște date stocate în memorie la o
anumită adresă.

### 3.1.1 Numele variabilelor {#311-variable-names}

Poți folosi orice caractere din intervalele 0-9, A-Z, a-z și underscore
(liniuța de jos) pentru numele variabilelor, cu următoarele reguli:

- Nu poți începe o variabilă cu o cifră 0-9.
- Nu poți începe numele unei variabile cu două underscore-uri.
- Nu poți începe numele unei variabile cu un underscore urmat de o literă
  mare A-Z.

Pentru Unicode, încearcă și vezi. Specificația are în §D.2 niște reguli
despre ce intervale de coduri Unicode (code points) sunt permise în ce părți ale
identificatorilor, dar e prea mult de scris aici și probabil oricum nu va
trebui să te gândești vreodată la asta.

### 3.1.2 Tipurile variabilelor {#312-variable-types}

În funcție de limbajele pe care le ai deja în trusa de unelte, s-ar putea
să fii sau să nu fii familiarizat cu ideea de tipuri. Dar C e cam
pretențios cu ele, așa că ar trebui să facem o recapitulare.

Câteva tipuri de exemplu, dintre cele mai de bază:

| Tip | Exemplu | Tipul în C |
| :--- | ---: | :--- |
| Întreg | `3490` | `int` |
| Virgulă mobilă | `3.14159` | `float`[^3] |
| Caracter (unul singur) | `'c'` | `char` |
| String | `"Hello, world!"` | `char *`[^4] |

C se străduiește să facă automat conversia între majoritatea tipurilor
numerice când i-o ceri. Dar în afară de asta, toate conversiile sunt
manuale, mai ales cele între string și numere.

Aproape toate tipurile din C sunt variante ale acestor tipuri.

Înainte să poți folosi o variabilă, trebuie să *declari* acea variabilă și
să-i spui lui C ce tip conține. Odată declarată, tipul variabilei nu mai
poate fi schimbat mai târziu, la rulare. Ce i-ai dat rămâne așa până când
iese din domeniul de vizibilitate (scope) și e reabsorbită în univers.

Hai să luăm codul nostru „Hello, world” de mai devreme și să-i adăugăm
câteva variabile:

```c numbers
#include <stdio.h>

int main(void)
{
    int i;    // Holds signed integers, e.g. -3, -2, 0, 1, 10
    float f;  // Holds signed floating point numbers, e.g. -3.1416

    printf("Hello, World!\n");  // Ah, blessed familiarity
}
```

Gata! Am declarat câteva variabile. Încă nu le-am folosit și amândouă sunt
neinițializate. Una conține un număr întreg, iar cealaltă un număr în
virgulă mobilă (un număr real, practic, dacă ai ceva bază în matematică).

Variabilele neinițializate au o valoare nedeterminată[^5]. Trebuie
inițializate, altfel trebuie să presupui că conțin un număr fără sens.

> Acesta e unul dintre locurile unde C te poate „prinde”. De cele mai
> multe ori, din experiența mea, valoarea nedeterminată e zero… dar poate
> varia de la o rulare la alta! Nu presupune niciodată că valoarea va fi
> zero, chiar dacă vezi că e. *Întotdeauna* inițializează explicit
> variabilele cu o valoare înainte să le folosești[^6].

Ce-i asta? Vrei să stochezi niște numere în variabilele alea? Nebunie
curată!

Hai s-o facem:

```c numbers
int main(void)
{
    int i;

    i = 2; // Assign the value 2 into the variable i

    printf("Hello, World!\n");
}
```

Beton. Am stocat o valoare. Hai s-o afișăm.

O vom face dându-i *două* argumente uimitoare funcției `printf()`. Primul
argument e un string care descrie ce să afișeze și cum să afișeze (numit
*string de format*), iar al doilea e valoarea de afișat, adică ce se află
în variabila `i`.

`printf()` caută prin string-ul de format o varietate de secvențe speciale
care încep cu semnul procent (`%`) și care îi spun ce să afișeze. De
exemplu, dacă găsește un `%d`, se uită la următorul parametru primit și îl
afișează ca întreg. Dacă găsește un `%f`, afișează valoarea ca float. Dacă
găsește un `%s`, afișează un string.

Astfel, putem afișa valori de diverse tipuri așa:

```c numbers
#include <stdio.h>

int main(void)
{
    int i = 2;
    float f = 3.14;
    char *s = "Hello, world!";  // char * ("char pointer") is a string

    printf("%s  i = %d and f = %f!\n", s, i, f);
}
```

Iar rezultatul va fi:

```text
Hello, world!  i = 2 and f = 3.14!
```

În felul ăsta, `printf()` seamănă probabil cu diversele tipuri de string-uri
de format sau string-uri parametrizate din alte limbaje pe care le
cunoști.

***NOTĂ:*** În secțiunile următoare, presupun pur și simplu că ai declarat
variabilele dinainte. Dacă exemplul folosește întregii `i` și `j`,
presupune că undeva deasupra exemplului aveam:

```c
int i, j;
```

### 3.1.3 Tipuri booleene {#313-boolean-types}

C are tipuri booleene, adevărat sau fals?

`1`!

Istoric vorbind, C nu avea un tip boolean, iar unii ar putea spune că încă
nu are.

În C, `0` înseamnă „fals”, iar orice valoare diferită de zero înseamnă
„adevărat”.

Deci `1` e adevărat. Și `-37` e adevărat. Iar `0` e fals.

Poți declara pur și simplu tipurile booleene ca `int`-uri:

```c
int x = 1;

if (x) {
    printf("x is true!\n");
}
```

În C23 primești `bool`, `true` și `false` adevărate. Înainte de asta, dacă
ai o versiune de C suficient de modernă, poți face `#include <stdbool.h>`
ca să obții același lucru.

```c numbers
#include <stdio.h>
#include <stdbool.h>  // not needed in C23

int main(void) {
    bool x = true;

    if (x) {
        printf("x is true!\n");
    }
}
```

Deși, tehnic, ar trebui să-i dai unei variabile `bool` valoarea `true`,
`false` sau rezultatul unei expresii care se evaluează la adevărat sau
fals, de fapt poți converti tot felul de lucruri în `bool`. Există niște
reguli specifice, dar lucrurile cam zero tind să se evalueze la `false`,
iar cele cam diferite de zero la adevărat.

Dar ai grijă dacă le amesteci, pentru că valoarea numerică a lui `true` e
`1`, probabil[^7], iar dacă te bazezi pe o altă valoare pozitivă ca să fie
adevărată, s-ar putea să nu se potrivească. De exemplu:

```c numbers
printf("%d\n", true == 12);  // Prints "0", false!
```

## 3.2 Operatori și expresii {#32-operators-and-expressions}

Operatorii din C ar trebui să-ți fie familiari din alte limbaje. Hai să
trecem în viteză prin câțiva dintre ei.

(Sunt o grămadă de detalii în plus, dar în secțiunea asta vom face doar
cât să putem începe.)

### 3.2.1 Aritmetică {#321-arithmetic}

Sper că astea îți sunt familiare:

```c
i = i + 3;  // Addition (+) and assignment (=) operators, add 3 to i
i = i - 8;  // Subtraction, subtract 8 from i
i = i * 9;  // Multiplication
i = i / 2;  // Division
i = i % 5;  // Modulo (division remainder)
```

Există variante prescurtate pentru toate cele de mai sus. Fiecare dintre
liniile acelea ar putea fi scrisă mai concis așa:

```c
i += 3;  // Same as "i = i + 3", add 3 to i
i -= 8;  // Same as "i = i - 8"
i *= 9;  // Same as "i = i * 9"
i /= 2;  // Same as "i = i / 2"
i %= 5;  // Same as "i = i % 5"
```

Nu există ridicare la putere. Va trebui să folosești una dintre variantele
funcției `pow()` din `math.h`.

Hai să intrăm în câteva dintre chestiile mai ciudate pe care s-ar putea să
nu le ai în celelalte limbaje ale tale!

### 3.2.2 Operatorul ternar {#322-ternary-operator}

C include și *operatorul ternar*. Acesta e o expresie a cărei valoare
depinde de rezultatul unei condiții încorporate în ea.

```c
// If x > 10, add 17 to y. Otherwise add 37 to y.

y += x > 10? 17: 37;
```

Ce harababură! Te vei obișnui cu el cu cât îl citești mai mult. Ca să te
ajut puțin, voi rescrie expresia de mai sus folosind instrucțiuni `if`:

```c
// This expression:

y += x > 10? 17: 37;

// is equivalent to this non-expression:

if (x > 10)
    y += 17;
else
    y += 37;
```

Compară-le pe cele două până vezi fiecare componentă a operatorului
ternar.

Sau, un alt exemplu, care afișează dacă un număr stocat în `x` e impar sau
par:

```c
printf("The number %d is %s.\n", x, x % 2 == 0? "even": "odd");
```

Specificatorul de format `%s` din `printf()` înseamnă afișează un string.
Dacă expresia `x % 2` se evaluează la `0`, valoarea întregii expresii
ternare se evaluează la string-ul `"even"`. Altfel se evaluează la
string-ul `"odd"`. Destul de tare!

E important de reținut că operatorul ternar nu e un control al fluxului,
cum e instrucțiunea `if`. E doar o expresie care se evaluează la o
valoare.

### 3.2.3 Pre- și post-incrementare și decrementare {#323-pre-and-post-increment-and-decrement}

Acum, hai să ne jucăm cu încă un lucru pe care poate nu l-ai mai văzut.

Aceștia sunt legendarii operatori de post-incrementare și
post-decrementare:

```c
i++;        // Add one to i (post-increment)
i--;        // Subtract one from i (post-decrement)
```

Foarte des, ei sunt folosiți doar ca versiuni mai scurte pentru:

```c
i += 1;        // Add one to i
i -= 1;        // Subtract one from i
```

dar diferența e mai subtilă de atât, ticăloșii ăștia isteți.

Hai să ne uităm la această variantă, pre-incrementarea și
pre-decrementarea:

```c
++i;        // Add one to i (pre-increment)
--i;        // Subtract one from i (pre-decrement)
```

La pre-incrementare și pre-decrementare, valoarea variabilei e
incrementată sau decrementată *înainte* ca expresia să fie evaluată. Apoi
expresia e evaluată cu noua valoare.

La post-incrementare și post-decrementare, valoarea expresiei e calculată
întâi cu valoarea așa cum e, și *apoi* valoarea e incrementată sau
decrementată, după ce valoarea expresiei a fost stabilită.

Le poți chiar încorpora în expresii, așa:

```c
i = 10;
j = 5 + i++;  // Compute 5 + i, _then_ increment i

printf("%d, %d\n", i, j);  // Prints 11, 15
```

Hai să comparăm asta cu operatorul de pre-incrementare:

```c
i = 10;
j = 5 + ++i;  // Increment i, _then_ compute 5 + i

printf("%d, %d\n", i, j);  // Prints 11, 16
```

Tehnica asta e folosită des la accesarea și manipularea array-urilor și
pointerilor. Îți oferă o cale să folosești valoarea dintr-o variabilă și
totodată să incrementezi sau să decrementezi acea valoare înainte sau după
ce e folosită.

Dar de departe cel mai des o vei vedea într-o buclă `for`:

```c
for (i = 0; i < 10; i++)
    printf("i is %d\n", i);
```

Dar mai multe despre asta mai târziu.

### 3.2.4 Operatorul virgulă {#324-the-comma-operator}

Acesta e un mod folosit rar de a separa expresii care se vor executa de la
stânga la dreapta:

```c
x = 10, y = 20;  // First assign 10 to x, then 20 to y
```

Pare cam caraghios, din moment ce ai putea înlocui virgula cu punct și
virgulă, nu?

```c
x = 10; y = 20;  // First assign 10 to x, then 20 to y
```

Dar e puțin diferit. A doua variantă înseamnă două expresii separate, pe
când prima e o singură expresie!

Cu operatorul virgulă, valoarea expresiei cu virgulă e valoarea expresiei
din extremitatea dreaptă:

```c
x = (1, 2, 3);

printf("x is %d\n", x);  // Prints 3, because 3 is rightmost
```

Dar chiar și asta e destul de forțat. Un loc obișnuit unde e folosit
operatorul virgulă e în buclele `for`, ca să faci mai multe lucruri în
fiecare secțiune a instrucțiunii:

```c
for (i = 0, j = 10; i < 100; i++, j++)
    printf("%d, %d\n", i, j);
```

Vom reveni la asta mai târziu.

### 3.2.5 Operatori condiționali {#325-conditional-operators}

Pentru valori booleene, avem o mulțime de operatori standard:

```c
a == b;  // True if a is equivalent to b
a != b;  // True if a is not equivalent to b
a < b;   // True if a is less than b
a > b;   // True if a is greater than b
a <= b;  // True if a is less than or equal to b
a >= b;  // True if a is greater than or equal to b
```

Nu confunda atribuirea (`=`) cu comparația (`==`)! Folosește două semne
egal ca să compari și unul ca să atribui.

Putem folosi expresiile de comparație cu instrucțiuni `if`:

```c
if (a <= 10)
    printf("Success!\n");
```

### 3.2.6 Operatori booleeni {#326-boolean-operators}

Putem înlănțui sau modifica expresiile condiționale cu operatori booleeni
pentru *și*, *sau* și *nu*.

| Operator | Sens boolean |
| :---: | :---: |
| `&&` | și |
| `\|\|` | sau |
| `!` | nu |

Un exemplu de „și” boolean:

```c
// Do something if x less than 10 and y greater than 20:

if (x < 10 && y > 20)
    printf("Doing something!\n");
```

Un exemplu de „nu” boolean:

```c
if (!(x < 12))
    printf("x is not less than 12\n");
```

`!` are precedență mai mare decât ceilalți operatori booleeni, așa că în
cazul ăsta trebuie să folosim paranteze.

Desigur, asta e exact același lucru cu:

```c
if (x >= 12)
    printf("x is not less than 12\n");
```

dar aveam nevoie de exemplu!

### 3.2.7 Operatorul `sizeof` {#327-the-sizeof-operator}

Acest operator îți spune dimensiunea (în bytes) pe care o ocupă în memorie
o anumită variabilă sau un anumit tip de date.

Mai exact, îți spune dimensiunea (în bytes) pe care o ocupă în memorie
*tipul unei anumite expresii* (care poate fi doar o singură variabilă).

Ea poate diferi de la un sistem la altul, cu excepția lui `char` și a
variantelor lui (care au întotdeauna 1 byte).

Și s-ar putea să nu pară foarte util acum, dar vom face referire la el
ici și colo, așa că merită să-l prezentăm.

Din moment ce calculează numărul de bytes necesari ca să stochezi un tip,
ai putea crede că returnează un `int`. Sau… din moment ce dimensiunea nu
poate fi negativă, poate un `unsigned`?

Dar se pare că C are un tip special ca să reprezinte valoarea returnată de
`sizeof`. E `size_t`, pronunțat „*size tee*”[^8]. Tot ce știm e că e un
tip întreg fără semn care poate conține dimensiunea în bytes a oricărui
lucru pe care i-l poți da lui `sizeof`.

`size_t` apare în multe locuri diferite unde se transmit sau se returnează
numere de lucruri. Gândește-te la el ca la o valoare care reprezintă un
număr de elemente.

Poți aplica `sizeof` unei variabile sau unei expresii:

```c
int a = 999;

// %zu is the format specifier for type size_t
// If your compiler balks at the "z" part, leave it off

printf("%zu\n", sizeof a);      // Prints 4 on my system
printf("%zu\n", sizeof(2 + 7)); // Prints 4 on my system
printf("%zu\n", sizeof 3.14);   // Prints 8 on my system

// If you need to print out negative size_t values, use %zd
```

Ține minte: e dimensiunea în bytes a *tipului* expresiei, nu dimensiunea
expresiei însăși. De aceea dimensiunea lui `2+7` e aceeași cu dimensiunea
lui `a` – amândouă sunt de tip `int`. Vom reveni la acest număr `4` chiar
în următorul bloc de cod…

…Unde vom vedea că poți aplica `sizeof` unui tip (reține că parantezele
sunt obligatorii în jurul numelui unui tip, spre deosebire de o
expresie):

```c
printf("%zu\n", sizeof(int));   // Prints 4 on my system
printf("%zu\n", sizeof(char));  // Prints 1 on all systems
```

E important de reținut că `sizeof` e o operație de *la compilare*
(compile-time)[^9]. Rezultatul expresiei e stabilit în întregime la
compilare, nu la rulare.

Ne vom folosi de asta mai târziu.

## 3.3 Controlul fluxului {#33-flow-control}

Valorile booleene sunt foarte bune, dar, desigur, nu ajungem nicăieri dacă
nu putem controla fluxul programului. Hai să ne uităm la câteva
construcții: `if`, `for`, `while` și `do-while`.

Întâi, o notă generală pentru mai departe, despre instrucțiuni și blocuri
de instrucțiuni, oferită de programatorul tău C prietenos din cartier:

După ceva de genul unei instrucțiuni `if` sau `while`, poți pune fie o
singură instrucțiune care să fie executată, fie un bloc de instrucțiuni
care să fie executate toate, una după alta.

Să începem cu o singură instrucțiune:

```c
if (x == 10) printf("x is 10\n");
```

Uneori se scrie și pe o linie separată. (Spațiile albe sunt în mare parte
irelevante în C – nu e ca în Python.)

```c
if (x == 10)
    printf("x is 10\n");
```

Dar ce faci dacă vrei să se întâmple mai multe lucruri din cauza
condiției? Poți folosi acolade încârligate ca să marchezi un *bloc* sau o
*instrucțiune compusă*.

```c
if (x == 10) {
    printf("x is 10\n");
    printf("And also this happens when x is 10\n");
}
```

E un stil foarte des întâlnit să folosești *întotdeauna* acolade
încârligate, chiar dacă nu sunt necesare:

```c
if (x == 10) {
    printf("x is 10\n");
}
```

Unii programatori simt că așa codul e mai ușor de citit și se evită erori
ca aceasta, unde lucrurile par vizual să fie în blocul `if`, dar de fapt
nu sunt.

```c
// BAD ERROR EXAMPLE

if (x == 10)
    printf("This happens if x is 10\n");
    printf("This happens ALWAYS\n");  // Surprise!! Unconditional!
```

`while`, `for` și celelalte construcții de buclă funcționează la fel ca în
exemplele de mai sus. Dacă vrei să faci mai multe lucruri într-o buclă sau
după un `if`, pune-le între acolade încârligate.

Cu alte cuvinte, `if` va executa singurul lucru de după `if`. Iar acel
singur lucru poate fi o singură instrucțiune sau un bloc de instrucțiuni.

### 3.3.1 Instrucțiunea `if`-`else` {#331-the-if-else-statement}

Am folosit deja `if` în mai multe exemple, pentru că probabil l-ai mai
văzut într-un limbaj, dar iată încă unul:

```c
int i = 10;

if (i > 10) {
    printf("Yes, i is greater than 10.\n");
    printf("And this will also print if i is greater than 10.\n");
}

if (i <= 10) printf("i is less than or equal to 10.\n");
```

În codul de exemplu, mesajul se va afișa dacă `i` e mai mare decât 10,
altfel execuția continuă cu linia următoare. Observă acoladele încârligate
de după instrucțiunea `if`; dacă condiția e adevărată, se va executa fie
prima instrucțiune sau expresie de imediat după if, fie grupul de cod din
acoladele încârligate de după `if`. Acest comportament de *bloc de cod* e
comun tuturor instrucțiunilor.

Desigur, pentru că C e distractiv în felul ăsta, poți face și ceva dacă
condiția e falsă, cu o clauză `else` la `if`-ul tău:

```c
int i = 99;

if (i == 10)
    printf("i is 10!\n");
else {
    printf("i is decidedly not 10.\n");
    printf("Which irritates me a little, frankly.\n");
}
```

Și le poți chiar înlănțui în cascadă ca să testezi o varietate de
condiții, așa:

```c
int i = 99;

if (i == 10)
    printf("i is 10!\n");

else if (i == 20)
    printf("i is 20!\n");

else if (i == 99) {
    printf("i is 99! My favorite\n");
    printf("I can't tell you how happy I am.\n");
    printf("Really.\n");
}
    
else
    printf("i is some crazy number I've never heard of.\n");
```

Totuși, dacă o iei pe drumul ăsta, nu uita să te uiți la instrucțiunea
[`switch`](#335-the-switch-statement), care poate fi o soluție mai bună.
Problema e că `switch` merge doar cu comparații de egalitate cu numere
constante. Cascada `if`-`else` de mai sus poate verifica inegalități,
intervale, variabile sau orice altceva poți construi într-o expresie
condițională.

### 3.3.2 Instrucțiunea `while` {#332-the-while-statement}

`while` e construcția ta de buclă cât se poate de obișnuită. Fă un lucru
cât timp o expresie condițională e adevărată.

Hai să facem una!

```c
// Print the following output:
//
//   i is now 0!
//   i is now 1!
//   [ more of the same between 2 and 7 ]
//   i is now 8!
//   i is now 9!

int i = 0;

while (i < 10) {
    printf("i is now %d!\n", i);
    i++;
}

printf("All done!\n");
```

Asta îți dă o buclă de bază. C are și o buclă `for`, care ar fi fost mai
curată pentru exemplul ăsta.

O folosire deloc rară a lui `while` e pentru buclele infinite, în care
repeți cât timp e adevărat:

```c
while (1) {
    printf("1 is always true, so this repeats forever.\n");
}
```

### 3.3.3 Instrucțiunea `do-while` {#333-the-do-while-statement}

Acum că am pus instrucțiunea `while` sub control, hai să ne uităm la vărul
ei apropiat, `do-while`.

Sunt practic la fel, doar că, dacă condiția buclei e falsă la prima
trecere, `do-while` se va executa o dată, dar `while` nu se va executa
deloc. Cu alte cuvinte, testul care decide dacă blocul se execută sau nu
are loc la *finalul* blocului la `do-while`. La `while`, are loc la
*începutul* blocului.

Hai să vedem pe un exemplu:

```c
// Using a while statement:

i = 10;

// this is not executed because i is not less than 10:
while(i < 10) {
    printf("while: i is %d\n", i);
    i++;
}

// Using a do-while statement:

i = 10;

// this is executed once, because the loop condition is not checked until
// after the body of the loop runs:

do {
    printf("do-while: i is %d\n", i);
    i++;
} while (i < 10);

printf("All done!\n");
```

Observă că în ambele cazuri condiția buclei e falsă din prima. Deci la
`while` bucla eșuează, iar blocul de cod care urmează nu se execută
niciodată. La `do-while`, însă, condiția e verificată *după* ce se execută
blocul de cod, așa că se execută întotdeauna cel puțin o dată. În cazul
ăsta, afișează mesajul, incrementează `i`, apoi condiția eșuează și se
continuă cu afișarea „All done!”.

Morala poveștii e următoarea: dacă vrei ca bucla să se execute cel puțin o
dată, indiferent de condiția buclei, folosește `do-while`.

Toate exemplele astea ar fi fost probabil mai bine făcute cu o buclă
`for`. Hai să facem ceva mai puțin determinist – repetă până apare un
anumit număr aleator!

```c numbers
#include <stdio.h>   // For printf
#include <stdlib.h>  // For rand

int main(void)
{
    int r;

    do {
        r = rand() % 100; // Get a random number between 0 and 99
        printf("%d\n", r);
    } while (r != 37);    // Repeat until 37 comes up
}
```

Notă pe margine: l-ai rulat de mai multe ori? Dacă da, ai observat că a
apărut din nou aceeași secvență de numere? Și iar. Și iar? Asta pentru că
`rand()` e un generator de numere pseudoaleatoare care trebuie
*inițializat* (seeded) cu un număr diferit ca să genereze o secvență
diferită. Caută funcția
[`srand()`](https://beej.us/guide/bgclr/html/split/stdlib.html#man-srand)[^10]
pentru mai multe detalii.

### 3.3.4 Instrucțiunea `for` {#334-the-for-statement}

Bine ai venit la una dintre cele mai populare bucle din lume! Bucla
`for`!

E o buclă grozavă dacă știi dinainte de câte ori vrei să se repete.

Ai putea face același lucru folosind doar o buclă `while`, dar bucla `for`
te poate ajuta să păstrezi codul mai curat.

Iată două bucăți de cod echivalente – observă cum bucla `for` e doar o
reprezentare mai compactă:

```c
// Print numbers between 0 and 9, inclusive...

// Using a while statement:

i = 0;
while (i < 10) {
    printf("i is %d\n", i);
    i++;
}

// Do the exact same thing with a for-loop:

for (i = 0; i < 10; i++) {
    printf("i is %d\n", i);
}
```

Exact, oameni buni – fac exact același lucru. Dar vezi cum instrucțiunea
`for` e puțin mai compactă și mai plăcută la ochi. (Utilizatorii de
JavaScript vor aprecia pe deplin originile ei din C în acest punct.)

E împărțită în trei părți, separate prin punct și virgulă. Prima e
inițializarea, a doua e condiția buclei, iar a treia e ce ar trebui să se
întâmple la finalul blocului dacă condiția buclei e adevărată. Toate trei
părțile sunt opționale.

```c
for (initialize things; loop if this is true; do this after each loop)
```

Reține că bucla nu se va executa nici măcar o dată dacă condiția buclei e
falsă de la început.

> **Curiozitate despre bucla `for`!**
>
> Poți folosi operatorul virgulă ca să faci mai multe lucruri în fiecare
> clauză a buclei `for`!
>
> ```c
> for (i = 0, j = 999; i < 10; i++, j--) {
>     printf("%d, %d\n", i, j);
> }
> ```

Un `for` gol va rula la nesfârșit:

```c
for(;;) {  // "forever"
    printf("I will print this again and again and again\n" );
    printf("for all eternity until the heat-death of the universe.\n");

    printf("Or until you hit CTRL-C.\n");
}
```

### 3.3.5 Instrucțiunea `switch` {#335-the-switch-statement}

În funcție de limbajele din care vii, s-ar putea să fii sau să nu fii
familiarizat cu `switch`, sau versiunea din C s-ar putea să fie chiar mai
restrictivă decât cea cu care ești obișnuit. E o instrucțiune care îți
permite să faci o varietate de acțiuni în funcție de valoarea unei expresii
întregi.

Practic, evaluează o expresie la o valoare întreagă și sare la `case`-ul
care corespunde acelei valori. Execuția continuă din acel punct. Dacă
întâlnește o instrucțiune `break`, execuția sare afară din `switch`.

Iată un exemplu în care, pentru un anumit număr de capre, afișăm o
impresie din burtă despre câte capre înseamnă asta.

```c numbers
#include <stdio.h>

int main(void)
{
    int goat_count = 2;

    switch (goat_count) {
        case 0:
            printf("You have no goats.\n");
            break;

        case 1:
            printf("You have a singular goat.\n");
            break;

        case 2:
            printf("You have a brace of goats.\n");
            break;

        default:
            printf("You have a bona fide plethora of goats!\n");
            break;
    }
}
```

În exemplul ăsta, `switch` va sări la `case 2` și va executa de acolo.
Când (și dacă) dă de un `break`, sare afară din `switch`.

De asemenea, s-ar putea să vezi eticheta aceea `default` acolo jos. Ea e
ce se întâmplă când niciun caz nu se potrivește.

Fiecare `case`, inclusiv `default`, e opțional. Și pot apărea în orice
ordine, dar e foarte obișnuit ca `default`, dacă există, să fie pus
ultimul.

Deci totul se comportă ca o cascadă `if`-`else`:

```c
if (goat_count == 0)
    printf("You have no goats.\n");
else if (goat_count == 1)
    printf("You have a singular goat.\n");
else if (goat_count == 2)
    printf("You have a brace of goats.\n");
else
    printf("You have a bona fide plethora of goats!\n");
```

Cu câteva diferențe importante:

- `switch` sare adesea mai repede la codul corect (deși specificația nu
  oferă o asemenea garanție).
- `if`-`else` poate face lucruri ca niște condiții relaționale cu `<` și
  `>=`, și poate lucra cu virgulă mobilă și alte tipuri, pe când `switch`
  nu poate.

Mai e un lucru simpatic la switch pe care îl vezi uneori și care e destul
de interesant: *fall through* (căderea în cazul următor).

Îți amintești cum `break` ne face să sărim afară din switch?

Ei bine, ce se întâmplă dacă *nu* punem `break`?

Se pare că pur și simplu continuăm în următorul `case`! Demonstrație!

```c
switch (x) {
    case 1:
        printf("1\n");
        // Fall through!
    case 2:
        printf("2\n");
        break;
    case 3:
        printf("3\n");
        break;
}
```

Dacă `x == 1`, acest `switch` va ajunge întâi la `case 1`, va afișa `1`,
dar apoi pur și simplu continuă cu următoarea linie de cod… care afișează
`2`!

Și apoi, în sfârșit, dăm de un `break`, așa că sărim afară din `switch`.

dacă `x == 2`, atunci ajungem doar la `case 2`, afișăm `2` și facem
`break` ca de obicei.

Lipsa unui `break` se numește *fall through*.

Dacă ești înainte de C23, pune *ÎNTOTDEAUNA* un comentariu în cod acolo
unde vrei să cazi în cazul următor, cum am făcut mai sus. Îi va scuti pe
alți programatori să se întrebe dacă ai vrut să faci asta. GCC va
recunoaște comentariile și va suprima avertismentele.

Sau ai putea folosi un atribut GCC nestandard, care nu mi-a plăcut
niciodată pentru că e urât și nestandard, dar atât GCC, cât și Clang îl
recunosc:

```c
switch (x) {
    case 1:
        printf("1\n");
        __attribute__((fallthrough));
    case 2:
        ...
```

Dar acum, în sfârșit, în C23, avem un mod standard de a face asta, cu
atribute:

```c
switch (x) {
    case 1:
        printf("1\n");
        [[fallthrough]];
    case 2:
        ...
```

Dar ține minte, acesta e unul dintre locurile obișnuite unde se strecoară
bug-uri în programele C: uiți să pui un `break` în `case`-ul tău. Trebuie
să-l pui dacă nu vrei să te rostogolești pur și simplu în cazul
următor[^11].

Mai devreme am spus că `switch` merge cu tipuri întregi – lasă-l așa. Nu
folosi acolo tipuri în virgulă mobilă sau string-uri. O mică portiță aici
e că poți folosi tipuri caracter, pentru că acestea sunt în secret tot
întregi. Așa că asta e perfect acceptabil:

```c
char c = 'b';

switch (c) {
    case 'a':
        printf("It's 'a'!\n");
        break;

    case 'b':
        printf("It's 'b'!\n");
        break;

    case 'c':
        printf("It's 'c'!\n");
        break;
}
```

În sfârșit, poți folosi `enum`-uri în `switch`, pentru că și ele sunt
tipuri întregi. Dar mai multe despre asta în capitolul despre `enum`.

[^1]: Un „byte” e de obicei un număr binar de 8 biți. Gândește-te la el
    ca la un întreg care poate conține doar valori de la 0 la 255
    inclusiv. Tehnic, C permite ca bytes să aibă orice număr de biți, iar
    dacă vrei să te referi fără ambiguitate la un număr de 8 biți, ar
    trebui să folosești termenul *octet*. Dar programatorii vor presupune
    că te referi la 8 biți când spui „byte”, dacă nu precizezi altfel.

[^2]: Simplific serios aici felul în care funcționează memoria modernă.
    Dar modelul mental funcționează, așa că te rog să mă ierți.

[^3]: Aici mint puțin. Tehnic, `3.14159` e de tip `double`, dar n-am
    ajuns încă acolo și vreau să asociezi `float` cu „Floating Point”
    (virgulă mobilă), iar C va converti bucuros acel tip într-un `float`.
    Pe scurt, nu-ți face griji de asta până mai târziu.

[^4]: Citește asta ca „pointer către un char” sau „char pointer”. „Char” de
    la character (caracter). Deși nu găsesc un studiu, din ce am auzit se
    pare că majoritatea oamenilor pronunță „ciar”, o minoritate spune
    „car”, iar câțiva spun „ker” (ca în „care”). Vom vorbi mai mult despre
    pointeri mai târziu.

[^5]: În vorbirea de zi cu zi spunem că au valori „aleatoare”, dar nu
    sunt cu adevărat numere aleatoare – nici măcar pseudo-aleatoare.

[^6]: Asta nu e strict 100% adevărat. Când vom ajunge să învățăm despre
    durata de stocare statică, vei afla că unele variabile sunt
    inițializate automat cu zero. Dar cel mai sigur e să le inițializezi
    întotdeauna.

[^7]: Tehnic, doar un bit dintr-un `char` e folosit ca să reprezinte
    `bool`-ul, așa că poate fi fie zero, fie unu. Doar că ce ajunge în
    biții rămași (de padding) ai `char`-ului e nespecificat. Pentru
    `false`, trebuie să fie sigur toți zero. Dar pentru `true`, nu sunt
    sigur că trebuie să fie toți zero.

[^8]: `_t` e prescurtarea de la `type`.

[^9]: Cu excepția array-urilor de lungime variabilă – dar asta e o
    poveste pentru altă dată.

[^10]: <https://beej.us/guide/bgclr/html/split/stdlib.html#man-srand>

[^11]: Asta a fost considerat un pericol atât de mare încât proiectanții
    limbajului de programare Go au făcut din `break` comportamentul
    implicit; trebuie să folosești explicit instrucțiunea `fallthrough` din
    Go dacă vrei să cazi în cazul următor.
