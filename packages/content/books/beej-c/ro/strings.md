# 7 String-uri {#7-strings}

În sfârșit! String-uri! Ce poate fi mai simplu?

Ei bine, se pare că string-urile nu sunt de fapt string-uri în C. Exact!
Sunt pointeri! Bineînțeles că sunt!

La fel ca array-urile, string-urile în C *abia dacă există*.

Dar hai să aruncăm o privire – nu e chiar așa mare scofală.

## 7.1 Literali string {#71-string-literals}

Înainte să începem, hai să vorbim despre literalii string (string literals) în
C. Aceștia sunt șiruri de caractere între ghilimele *duble* (`"`).
(Apostrofurile încadrează caractere și sunt cu totul altă mâncare de pește.)

Exemple:

```c
"Hello, world!\n"
"This is a test."
"When asked if this string had quotes in it, she replied, \"It does.\""
```

Primul are un caracter de linie nouă la sfârșit – un lucru pe care îl vezi
foarte des.

Ultimul are ghilimele înăuntru, dar vezi că fiecare e precedată (spunem
„escapată”) de un backslash (`\`), care arată că în locul acela din string
trebuie să apară o ghilimea propriu-zisă. Așa face compilatorul C diferența
între afișarea unei ghilimele duble și ghilimeaua dublă de la sfârșitul
string-ului.

## 7.2 Variabile string {#72-string-variables}

Acum că știm cum să facem un literal string, hai să-l atribuim unei variabile
ca să putem face ceva cu el.

```c
char *s = "Hello, world!";
```

Uită-te la tipul ăla: pointer către un `char`. Variabila string `s` e de fapt
un pointer către primul caracter din string-ul acela, adică `H`.

Și îl putem afișa cu specificatorul de format `%s` (de la „string”):

```c
char *s = "Hello, world!";

printf("%s\n", s);  // "Hello, world!"
```

## 7.3 Variabile string ca array-uri {#73-string-variables-as-arrays}

O altă variantă e asta, aproape echivalentă cu folosirea lui `char*` de mai
sus:

```c
char s[14] = "Hello, world!";

// or, if we were properly lazy and have the compiler
// figure the length for us:

char s[] = "Hello, world!";
```

Asta înseamnă că poți folosi notația de array ca să accesezi caracterele dintr-un
string. Hai să facem exact asta ca să afișăm toate caracterele dintr-un string
pe aceeași linie:

```c numbers
#include <stdio.h>

int main(void)
{
    char s[] = "Hello, world!";

    for (int i = 0; i < 13; i++)
        printf("%c", s[i]);
    printf("\n");
}
```

Observă că folosim specificatorul de format `%c` ca să afișăm un singur
caracter.

Și, uite ce tare. Programul va merge la fel de bine dacă schimbăm definiția lui
`s` ca să fie de tipul `char*`:

```c numbers
#include <stdio.h>

int main(void)
{
    char *s = "Hello, world!";   // char* here

    for (int i = 0; i < 13; i++)
        printf("%c", s[i]);    // But still use arrays here...?
    printf("\n");
}
```

Și tot putem folosi notația de array ca să ne facem treaba când îl afișăm! E
surprinzător, dar asta doar pentru că încă n-am vorbit despre echivalența
array/pointer. Dar e încă un indiciu că array-urile și pointerii sunt, în
adâncul lor, același lucru.

## 7.4 Inițializarea string-urilor {#74-string-initializers}

Am văzut deja câteva exemple în care inițializăm variabile string cu literali
string:

```c
char *s = "Hello, world!";
char t[] = "Hello, again!";
```

Dar aceste două inițializări sunt subtil diferite. Un literal string, la fel ca
un literal întreg, are memoria gestionată automat de compilator pentru tine! Cu
un întreg, adică o bucată de date de dimensiune fixă, compilatorul se descurcă
destul de ușor. Dar string-urile sunt o bestie cu un număr variabil de bytes, pe
care compilatorul o îmblânzește aruncând-o într-o bucată de memorie și dându-ți
un pointer către ea.

Forma asta arată spre locul unde a fost pus string-ul. De obicei, locul acela e
într-un ținut îndepărtat de restul memoriei programului tău – memorie doar
pentru citire (read-only) – din motive legate de performanță și siguranță.

```c
char *s = "Hello, world!";
```

Deci, dacă încerci să modifici string-ul acela așa:

```c
char *s = "Hello, world!";

s[0] = 'z';  // BAD NEWS: tried to mutate a string literal!
```

Comportamentul e nedefinit. Probabil, în funcție de sistemul tău, programul va
crăpa.

Dar dacă îl declari ca array, e altceva. Compilatorul nu pitește bytes-ii ăia în
altă parte a orașului, ci sunt chiar aici, pe stradă. Ăsta e o *copie*
modificabilă a string-ului – una pe care o putem schimba după bunul plac:

```c
char t[] = "Hello, again!";  // t is an array copy of the string 
t[0] = 'z'; //  No problem

printf("%s\n", t);  // "zello, again!"
```

Așa că ține minte: dacă ai un pointer către un literal string, nu încerca să-l
modifici! Iar dacă folosești un string între ghilimele duble ca să inițializezi
un array, ăla nu e de fapt un literal string.

## 7.5 Cum afli lungimea unui string {#75-getting-string-length}

Nu poți, pentru că C nu o ține minte pentru tine. Și când zic „nu poți”, de fapt
vreau să spun „poți”[^1]. Există o funcție în `<string.h>`, numită `strlen()`,
care poate fi folosită ca să calculezi lungimea oricărui string în bytes[^2].

```c numbers
#include <stdio.h>
#include <string.h>

int main(void)
{
    char *s = "Hello, world!";

    printf("The string is %zu bytes long.\n", strlen(s));
}
```

Funcția `strlen()` returnează tipul `size_t`, care e un tip întreg, deci îl poți
folosi în calcule cu întregi. Afișăm `size_t` cu `%zu`.

Programul de mai sus afișează:

```text
The string is 13 bytes long.
```

Grozav! Deci *este* posibil să afli lungimea string-ului!

Dar… dacă C nu ține nicăieri minte lungimea string-ului, de unde știe cât de
lung e string-ul?

## 7.6 Terminarea string-urilor {#76-string-termination}

C face string-urile un pic altfel decât multe limbaje de programare, și de fapt
altfel decât aproape orice limbaj de programare modern.

Când faci un limbaj nou, ai în principiu două variante ca să păstrezi un string
în memorie:

1.  Păstrezi bytes-ii string-ului împreună cu un număr care indică lungimea
    string-ului.

2.  Păstrezi bytes-ii string-ului și marchezi sfârșitul string-ului cu un byte
    special, numit *terminator*.

Dacă vrei string-uri mai lungi de 255 de caractere, varianta 1 cere cel puțin
doi bytes ca să păstreze lungimea. Pe când varianta 2 cere doar un byte ca să
termine string-ul. Deci se economisește puțin.

Bineînțeles, în zilele noastre pare ridicol să-ți faci griji că economisești un
byte (sau 3 – multe limbaje te lasă bucuroase să ai string-uri lungi de 4
gigabytes). Dar pe vremuri, conta mai mult.

Așa că C a ales varianta \#2. În C, un „string” e definit de două caracteristici
de bază:

- Un pointer către primul caracter din string.
- Un byte cu valoarea zero (sau caracterul `NUL`[^3]) undeva în memorie după
  pointer, care indică sfârșitul string-ului.

Un caracter `NUL` poate fi scris în cod C ca `\0`, deși nu prea ai nevoie să
faci asta des.

Când pui un string între ghilimele duble în codul tău, caracterul `NUL` e inclus
automat, implicit.

```c
char *s = "Hello!";  // Actually "Hello!\0" behind the scenes
```

Având asta în minte, hai să scriem propria noastră funcție `strlen()`, care
numără `char`-urile dintr-un string până găsește un `NUL`.

Procedura e să parcurgem string-ul căutând un singur caracter `NUL`, numărând pe
măsură ce înaintăm[^4]:

```c
int my_strlen(char *s)
{
    int count = 0;

    while (s[count] != '\0')  // Single quotes for single char
        count++;

    return count;
}
```

Și cam așa își face treaba și `strlen()`, cea din biblioteca standard.

## 7.7 Cum copiezi un string {#77-copying-a-string}

Nu poți copia un string cu operatorul de atribuire (`=`). Tot ce face el e să
copieze pointerul către primul caracter… așa că ajungi cu doi pointeri către
același string:

```c numbers
#include <stdio.h>

int main(void)
{
    char s[] = "Hello, world!";
    char *t;

    // This makes a copy of the pointer, not a copy of the string!
    t = s;

    // We modify t
    t[0] = 'z';

    // But printing s shows the modification!
    // Because t and s point to the same string!

    printf("%s\n", s);  // "zello, world!"
}
```

Dacă vrei să faci o copie a unui string, trebuie să-l copiezi byte cu byte –
adică vei lua fiecare byte al string-ului dintr-un loc din memorie și îl vei
duplica în altă parte în memorie. Funcția `strcpy()` face asta mai ușor.[^5]

Înainte să copiezi string-ul, asigură-te că ai loc unde să-l copiezi, adică
array-ul destinație care va ține caracterele trebuie să fie cel puțin la fel de
lung ca string-ul pe care îl copiezi.

```c numbers
#include <stdio.h>
#include <string.h>

int main(void)
{
    char s[] = "Hello, world!";
    char t[100];  // Each char is one byte, so plenty of room

    // This makes a copy of the string!
    strcpy(t, s);

    // We modify t
    t[0] = 'z';

    // And s remains unaffected because it's a different string
    printf("%s\n", s);  // "Hello, world!"

    // But t has been changed
    printf("%s\n", t);  // "zello, world!"
}
```

Observă că la `strcpy()` pointerul destinație e primul argument, iar pointerul
sursă e al doilea. Un truc pe care îl folosesc ca să țin minte asta e că e
ordinea în care ai fi pus `t` și `s` dacă o atribuire cu `=` ar merge pentru
string-uri, cu sursa în dreapta și destinația în stânga.

[^1]: Deși e adevărat că C nu ține minte lungimea string-urilor.

[^2]: Dacă folosești setul de caractere de bază sau un set de caractere pe 8
    biți, ești obișnuit ca un caracter să fie un byte. Totuși, asta nu e
    adevărat pentru toate codificările de caractere.

[^3]: E altceva decât pointerul `NULL`, iar eu o să-l scriu prescurtat `NUL`
    când vorbesc despre caracter, față de `NULL` pentru pointer.

[^4]: Mai târziu vom învăța un mod mai elegant de a face asta, cu aritmetica
    pointerilor.

[^5]: Mai există o funcție, numită `strncpy()`, care limitează numărul de bytes
    copiați. Unii zic că ar trebui să folosești mereu `strncpy()`, pentru că te
    protejează de depășirea buffer-ului. Alții zic că n-ar trebui să folosești
    niciodată `strncpy()`, pentru că nu-ți termină neapărat string-urile, încă
    o capcană grotescă în care să te împuști singur în picior (footgun). Dacă
    vrei să fii cu adevărat în siguranță, poți să-ți scrii propria versiune de
    `strncpy()`, care termină mereu string-ul.
