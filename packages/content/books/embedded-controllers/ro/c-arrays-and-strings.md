# Array-uri și string-uri în C {#c-arrays-and-strings}

## 6.1 Introducere {#61-introduction}

Până acum n-am vorbit prea mult despre string-urile de caractere, adică variabile care conțin date nenumerice, cum ar fi numele sau adresa unei persoane. În C nu există un tip de variabilă string (spre deosebire de Python). În C, string-urile nu sunt altceva decât array-uri de caractere. Array-urile sunt o simplă grupare de variabile de același fel, într-o secvență, toate cu același nume și accesate printr-un număr de index. Se comportă asemănător cu array-urile din majoritatea celorlalte limbaje (sau cu listele din Python). Array-urile din C pot avea una, două sau mai multe dimensiuni. Iată câteva exemple de declarații:

|  |  |
| --- | --- |
| `float results[10];` | Un array de 10 valori float |
| `long int x[20];` | Un array de 20 de valori long, adică 80 de bytes |
| `char y[10][15];` | Un array cu două dimensiuni, 10 pe 15 valori char, 150 de bytes în total |

Observă folosirea parantezelor drepte și a mai multor perechi de paranteze drepte pentru array-urile cu mai multe dimensiuni. De asemenea, array-urile din C se numără de la indexul 0, nu de la 1.[^1] De exemplu, primul element din `results[]` este `results[0]`. Ultimul element este `results[9]`. Aici nu există niciun element `results[10]`. Acela ar fi un acces nepermis. Poți inițializa array-urile de la început enumerând valorile între acolade, separate prin virgulă:

```c
double a[5] = {1.0, 2.0, 4.7, -177.0, 6.3e4};
```

Dacă nu scrii indexul, primești atâtea elemente câte inițializezi:

```c
short int b[] = {1, 5, 6, 7};	/* four elements */
```

Dacă declari mai multe decât inițializezi, celelalte primesc valoarea zero dacă array-ul e global sau static (dar nu și dacă e auto).

```c
short int c[10] = {1, 3, 20};	/* remaining 7 are set to 0 */
```

Dacă lucrezi cu string-uri de caractere, ai putea introduce codurile ASCII ale caracterelor, dar în majoritatea cazurilor ar fi plictisitor. C te lasă să scrii caracterul între ghilimele simple și face el conversia:

```c
char m[20] = {‘m’, ‘y’, ‘ ’, ‘d’, ‘o’, ‘g’, 0};
```

(Motivul pentru acel 0 de la sfârșit va fi limpede imediat.) Și mai ușor e să scrii string-ul între ghilimele duble:

```c
char n[20]={“Bill the cat”};
```

Uită-te la string-ul `n[]` de mai sus. Conține 12 caractere, dar a fost declarat să țină 20. De ce să faci asta? Ei bine, s-ar putea să ai nevoie să copiezi mai târziu alt string în această variabilă. Dacă declari o valoare mai mare, variabila va putea ține mai târziu un string mai lung. Poate te întrebi acum de unde „știu” funcțiile din biblioteca C să folosească la un moment dat doar o parte din spațiul alocat (în cazul acesta, doar primele 12 caractere). Se poate datorită unei reguli simple: **Toate string-urile trebuie să fie terminate cu nul.** Adică după ultimul caracter folosit trebuie să urmeze caracterul nul, numeric 0. La inițializarea directă a string-ului `n[]`, caracterul nul e adăugat automat după ultimul caracter, *t*. La inițializarea lui `m[]`, caracter cu caracter, a trebuit s-o facem manual. Caracterul nul e extrem de important. Funcțiile care prelucrează sau afișează string-uri caută caracterul nul de la sfârșit ca să afle când și-au terminat treaba. Fără el, funcțiile vor răscoli mai departe memoria până dau în cele din urmă peste un nul, ceea ce poate provoca violări ale sistemului și chiar căderea aplicației sau a sistemului de operare. Observă că

```c
char my_pet[] = {“fido”};
```

declară de fapt cinci caractere, nu patru (patru litere plus caracterul nul de la sfârșit). Pentru că C numără de la indexul 0, declarația aceasta e echivalentă cu:

```c
my_pet[0]= ‘f’;
my_pet[1]= ‘i’;
my_pet[2]= ‘d’;
my_pet[3]= ‘o’;
my_pet[4]=  0;
```

Caracterul nul de la sfârșit poate fi scris și `‘\0’`. E important de observat că, fără backslash, înseamnă cu totul altceva! `‘\0’` înseamnă nul, dar `‘0’` înseamnă cifra 0.

## 6.2 Lucrul cu string-uri {#62-string-manipulation}

Un aspect al string-urilor din C care îi încurcă pe începători (mai ales pe cei care vin din BASIC sau chiar din Python) este cum lucrezi cu ele. Adică, cum copiezi un string în altul, cum compari string-uri, cum extragi un subșir și așa mai departe? Pentru că string-urile sunt de fapt array-uri, nu poți atribui unul celuilalt, ca în `a[] = b[];` În schimb, ne bazăm pe o serie de funcții pentru string-uri din biblioteca string. Ca să folosești aceste funcții, trebuie să-ți legi codul cu biblioteca string și să pui `#include <string.h>` la începutul codului. Ca să copiezi un string în altul, folosește `strcpy()`. Șablonul e:

```c
strcpy( destination, source );
```

Așadar, dacă ai vrea să copiezi conținutul lui `my_pet[]` în `n[]`, ai putea scrie:

```c
strcpy( &n[0], &my_pet[0] );
```

Dacă mai ești treaz în acest moment, poate întrebi „Ce-i cu ampersandul ăla?” Bună întrebare! Funcția de copiere a string-urilor are nevoie de adresele de început ale celor două array-uri. În esență, tot ce face e să copieze câte un caracter de la sursă la destinație. Când dă de caracterul nul de la sfârșit, a terminat. Am văzut deja operatorul „adresa lui” (`&`) mai devreme, când ne-am uitat la `scanf()`. Așa că tot ce spunem aici e „La sursă, începe de la adresa primului caracter din `my_pet[]`, iar la destinație, începe de la primul caracter din `n[]`.” Poate fi puțin greoi, așa că C oferă o scurtătură. Te poți gândi că `&` și `[]` cam se anulează reciproc. În mod normal am scrie:

```c
strcpy( n, my_pet );
```

Reține că e perfect acceptabil să folosești alt index decât zero dacă ai nevoie să copiezi doar o bucată din string. Dacă vrei, ai putea începe copierea de la indexul 2 și ai obține doar „do” în loc de „fido”:

```c
strcpy( n, &my_pet[2] );
```

Și asta se poate scurta, folosind:

```c
strcpy( n, my_pet+2 );
```

adică nu începe de la adresa primului element din `my_pet[]`, ci cu 2 caractere mai încolo. Vom privi mult mai de aproape astfel de operații când vom examina adresele și pointerii.

Ce se întâmplă dacă string-ul sursă are mai multe caractere decât s-au alocat pentru string-ul destinație? De exemplu, ce-ar fi dacă ai face asta?

```c
strcpy( my_pet, n );
```

Rezultă o suprascriere a memoriei, care poate distruge din greșeală alte variabile sau funcții. Foarte rău! Programul tău poate să cadă, iar în unele cazuri poate cădea și sistemul de operare. Ca să te protejezi de asta, poți folosi `strncpy()`. Ea pune o limită numărului de caractere copiate, prin adăugarea unui al treilea argument. Pentru că destinația are loc doar pentru 5 caractere, ai folosi:

```c
strncpy( my_pet, n, 5 );
```

Funcția aceasta se va opri la 5 caractere. Din păcate, nu va termina automat string-ul cu nul dacă se atinge limita. Ca să fii în siguranță, ar trebui să adaugi linia următoare:

```c
my_pet[4] = 0; /* force null termination */
```

Ține minte, pentru că C numără de la 0, indexul 4 e al cincilea (și ultimul) element. Există multe funcții pentru lucrul cu string-uri, precum și cu caractere individuale. Iată o listă scurtă:

|  |  |
| --- | --- |
| `strcmp()` | Compară două string-uri (alfabetic) |
| `strcmpi()` | La fel ca mai sus, dar fără să țină cont de majuscule și minuscule |
| `strncmp()` | Compară două string-uri, cu o lungime maximă |
| `strncat()` | Concatenează două string-uri, cu o lungime maximă |
| `strlen()` | Află lungimea unui string (numărul de caractere dinaintea celui nul) |

*Figura 6.1, funcții pentru string-uri*

Următoarele lucrează cu un singur caracter. Din nou, e doar o mostră, ca să-ți faci o idee despre ce există. Folosește `#include <ctype.h>`

|  |  |
| --- | --- |
| `isupper()` | Stabilește dacă un caracter e literă mare |
| `isalpha()` | Stabilește dacă un caracter e literă (nu cifră, semn de punctuație etc.) |
| `tolower()` | Transformă caracterul în varianta lui cu literă mică |

*Figura 6.2, funcții pentru caractere*

Dacă nu ai documentația bibliotecii, poate fi foarte instructiv pur și simplu să deschizi diverse fișiere header și să te uiți la prototipurile funcțiilor, ca să vezi ce e disponibil. Totuși, orice ai face, **nu modifica aceste fișiere!**

În sfârșit, dacă ai nevoie să convertești string-uri numerice în valori întregi sau în virgulă mobilă, folosește funcțiile `atoi()`, `atol()` și `atof()`. (ASCII în int sau long int în stdlib.h, ASCII în float în math.h).

## 6.3 Exerciții {#63-exercises}

1. Scrie codul care declară un array de 12 numere reale în simplă precizie.

2. Scrie codul care declară un array de 15 întregi cu semn pe opt biți.

3. Presupune că a fost declarat un array de 100 de numere reale în dublă precizie, numit `points`. Scrie codul care afișează primul element din `points`. Scrie și codul care dă ultimului element din `points` valoarea 0.0.

4. Declară un string numit `mammal` și inițializează-l cu cuvântul *woodchuck*.

5. Vezi vreo posibilă problemă în acest fragment de cod de inițializare? Dacă da, explică problemele și cum ar putea fi corectate.

   ```c
   char bird;

   bird[0]=’s’
   bird[1]=’w’
   bird[2]=’a’
   bird[3]=’l’
   bird[4]=’l’
   bird[5]=’o’
   bird[6]=’w’
   ```

[^1]: Motivul va fi limpede când vom ajunge la adrese și pointeri.
