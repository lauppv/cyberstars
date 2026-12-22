# Bazele limbajului C, partea a II-a {#c-basics-ii}

## 4.1 Intrare și ieșire {#41-input-and-output}

Am văzut cum se folosește `printf()` ca să trimiți informații pe ecranul calculatorului. `printf()` e o funcție foarte mare și complicată, cu multe variante posibile de specificatori de format. Specificatorii de format sunt „chestiile cu %” folosite ca marcaje de poziție pentru valori. Câteva exemple:

|  |  |
| --- | --- |
| `%f` | float |
| `%lf` | double (long float) |
| `%e` | float în notație exponențială |
| `%g` | float, în varianta mai scurtă dintre stilurile `e` și `f` |
| `%d` | întreg zecimal |
| `%ld` | întreg long zecimal |
| `%x` | întreg hexazecimal (hex sau baza 16) |
| `%o` | întreg octal (baza 8) |
| `%u` | întreg fără semn |
| `%c` | un singur caracter |
| `%s` | string de caractere |

*Figura 4.1, tipuri de formate pentru afișare*

Să presupunem că ai vrea să afișezi valoarea variabilei `ans` în zecimal, hex și octal. Instrucțiunea următoare le-ar face pe toate:

```c
printf(“The answer is %d, or hex %x, or octal %o.\n”, ans, ans, ans );
```

Observă cum sunt etichetate cele trei variabile. E important. Dacă ai afișa ceva în hex fără vreo etichetă, s-ar putea să nu știi dacă e hex sau zecimal. De exemplu, dacă ai vedea doar numărul „23”, de unde ai ști că e 23 zecimal sau 23 hex (35 zecimal)? Și, dacă tot vorbim de asta, cum ai scrie o constantă hex în codul tău C? Nici compilatorul n-ar avea de unde să „știe”. Ca să rezolvăm problema, valorile hex primesc prefixul `0x`. Astfel, avem `0x23` pentru 23 hex. Funcția `printf()` nu adaugă automat `0x` la afișare. Motivul e că ar putea să te încurce dacă ai un tabel plin doar cu valori hex. E destul de ușor să folosești `0x%d` în loc de simplul `%d` ca format de ieșire.

Poți adăuga și un specificator de lățime a câmpului. De exemplu, `%5d` înseamnă: afișează întregul în zecimal pe minimum 5 spații. La fel, `%6.2f` înseamnă: afișează valoarea în virgulă mobilă pe minimum 6 spații. Partea „.2” e un specificator de precizie și arată aici că se folosesc 2 cifre după punctul zecimal. După cum vezi, e o funcție foarte puternică și flexibilă!

Funcția-pereche, pentru intrare, este `scanf().` Seamănă cu instrucțiunea `input` din Python. Deși poți cere mai multe valori odată, în general e cel mai bine să ceri o singură valoare când folosești această funcție. Folosește același fel de specificatori de format ca `printf()`. E un lucru important de reținut. Funcția `scanf()` trebuie să știe unde în memoria calculatorului să pună valoarea introdusă. Nu e destul să-i spui numele variabilei. Trebuie să-i spui unde se află variabila în memorie, cu alte cuvinte, trebuie să precizezi adresa variabilei. C folosește operatorul `&` cu sensul „adresa lui”. De exemplu, dacă vrei să obții un întreg de la utilizator și să-l pui într-o variabilă numită `voltage`, ai putea vedea un fragment de program ca acesta…

```c
printf(“Please enter the voltage:”);
scanf(“%d”, &voltage);
```

**Programatorii începători uită foarte des de `&`. Ești avertizat!**

## 4.2 Dimensiunile variabilelor {#42-variable-sizes}

O întrebare des întâlnită printre programatorii începători este „De ce există atâtea dimensiuni de variabile?” Avem două dimensiuni diferite de numere reale: `float` pe 32 de biți și `double` pe 64 de biți. Avem și trei dimensiuni diferite de întregi, pe 8, 16 și 32 de biți[^1]. În multe limbaje există doar real și întreg, fără variații de dimensiune, așa că de ce oferă C atâtea variante? Motivul e că **nu** există „o mărime care se potrivește tuturor”. Ai de ales ca să-ți poți optimiza codul. Dacă ai o variabilă cu valori, să zicem, între 0 și 1000, nu e nevoie să folosești mai mult de un întreg short (16 biți). Un întreg pe 32 de biți nu face decât să consume mai multă memorie. Poate crezi că 2 bytes în plus nu sunt mare lucru, dar ține minte că în unele cazuri vorbim despre controllere embedded, nu despre sisteme desktop. Unele controllere mici pot avea doar câteva sute de bytes de memorie disponibili pentru date. Chiar și pe sisteme desktop cu gigabytes de memorie, alegerea unei dimensiuni greșite poate fi dezastruoasă. De exemplu, să presupunem că ai un sistem cu un convertor analog-digital pentru audio. Rata de eșantionare standard la CD este de 44.100 de eșantioane pe secundă. Fiecare eșantion e o valoare pe 16 biți (2 bytes), ceea ce produce o rată de date de 88.100 de bytes pe secundă. Acum imaginează-ți că ai nevoie de destulă memorie pentru o melodie stereo de cinci minute. Asta înseamnă aproape 53 de megabytes de memorie. Dacă ai fi ales întregi long (32 de biți) ca să ții aceste date, ți-ar fi trebuit în schimb cam 106 megabytes. Pentru că valorile puse pe un CD audio nu depășesc niciodată 16 biți, ar fi o prostie să aloci mai mult de 16 biți pentru fiecare valoare. Totuși, dimensiunile datelor sunt multipli ai unui byte dați de puteri ale lui 2, așa că nu poți alege un întreg cu lungimea de, să zicem, 22 de biți. În general ai 8, 16 sau 32 (unele controllere au o limită superioară de 16 biți).

Cât despre `float` față de `double`, `float` se folosește acolo unde spațiul e prețios. Are un domeniu mai mic (dimensiunea exponentului) și o precizie mai mică (numărul de cifre semnificative) decât `double`. În general, `double` e de preferat și e norma pentru majoritatea funcțiilor matematice. Simplele valori float sunt numite uneori *singles* (adică simplă precizie, față de dublă precizie).

Dacă nu știi dimensiunea unui anumit element de date (de exemplu, un `int` poate avea fie 16, fie 32 de biți, în funcție de hardware și de compilator), poți folosi comanda `sizeof()`. Arată ca o funcție, dar de fapt e construită în limbaj. Argumentul e elementul sau expresia care te interesează. Returnează dimensiunea necesară, în bytes.

```c
size = sizeof( int );
```

`size` va fi 2 sau 4, în funcție de sistem.

## 4.3 Mai multă matematică {#43-more-math}

OK, deci ce se întâmplă dacă aduni sau înmulțești două valori `short int` și rezultatul are mai mult de 16 biți? Ajungi la o depășire de domeniu. Reține că compilatorul nu te poate avertiza, pentru că, dacă se întâmplă sau nu, depinde în întregime de valorile introduse de utilizator și calculate apoi în program. Să sperăm că vei lua mereu în calcul valorile maxime și vei alege dimensiuni de date potrivite, iar asta nu va fi o problemă. Dar ce se întâmplă de fapt? Pe scurt, biții cei mai de sus vor fi ignorați. Gândește-te la un întreg fără semn pe 8 biți. Merge de la 0 la 255. 255 e reprezentat prin opt cifre de 1. Ce se întâmplă dacă aduni la el valoarea 1? Obții un număr pe 9 biți: un 1 urmat de opt zerouri. Al nouălea bit e aruncat, pentru că variabila are doar opt biți. Astfel, 255 plus 1 este egal cu 0! Asta poate crea probleme serioase! De exemplu, să presupunem că ai vrea să folosești variabila aceasta drept contor de buclă. Vrei să treci printr-o buclă de 500 de ori. Bucla nu se va termina niciodată, pentru că un întreg pe 8 biți nu poate ajunge atât de sus. Tot aduni unu la el, dar el tot sare înapoi la 0 după ce ajunge la 255. Comportamentul acesta nu e numai rău; de fapt, poate fi folosit cu succes la lucruri precum întreruperile și timerele, după cum vom vedea.

Ce se întâmplă dacă amesteci tipuri diferite de variabile? De exemplu, ce se întâmplă dacă împarți un `double` la un `int` sau un `float` la `double`? C va *promova* tipurile cu dimensiune/precizie mai mică la tipul mai mare și apoi va face operația. Uneori poate fi o problemă dacă încerci să atribui rezultatul înapoi unui tip mai mic, chiar dacă știi că va „încăpea” mereu. Compilatorul se va plânge dacă împarți un `long int` la alt `long int` și încerci să atribui rezultatul unui `short int`. Poți ocoli problema folosind un *cast*. E felul tău de a-i spune compilatorului că știi că există o posibilă problemă, dar să meargă totuși înainte (să sperăm că pentru că știi că va merge mereu, nu doar pentru că vrei să scapi de avertismentul compilatorului). Cast-ul din C seamănă cu conversia de tip din Python (de ex. funcția `int()`). Iată un exemplu.

```c
short int x, y=20;
long int z=3;

x=(short int)(y/z);
```

Observă cum îi ceri compilatorului să transforme împărțirea într-un `short int`. Altfel, rezultatul e de fapt un `long int`, pentru că `y` e promovat la nivelul lui `z`. Care e valoarea lui `x`? Păi 6, desigur! Ține minte, partea fracționară nu are sens la împărțirile între întregi, așa că se pierde.

Cast-ul e util și când folosești funcții matematice. Dacă trebuie să folosești `float`, poți face cast la/din `double` ca să te folosești de funcțiile definite cu `double`. De exemplu, să presupunem că `a`, `b` și `c` sunt declarate ca `float`, dar vrei să folosești funcția `pow()` ca să ridici `a` la puterea `b`. `pow()` e definită să primească două argumente `double` și să returneze un rezultat `double`.

```c
c = (float)pow( (double)a, (double)b );
```

Acesta e un exemplu foarte explicit. De multe ori te poți baza pe o promovare prin „cast tăcut”, care face treaba în locul tău, ca în exemplul cu întregi de mai sus. Uneori e bine să fii explicit, fie și doar ca formă de documentare.

## 4.4 Operații pe biți {#44-bitwise-operations}

Uneori vrei să faci operații pe biți în loc de matematică obișnuită. De exemplu, ce faci dacă vrei să faci un ȘI (AND) logic între două variabile, bit cu bit? Operațiile pe biți sunt foarte des întâlnite în programarea microcontrolerelor, ca mijloc de a pune pe 1, a pune pe 0 și a testa anumiți biți din registrele de control (de exemplu, ca să treci un anumit pin al unui port digital în modul de citire în loc de cel de scriere). C are o serie de operatori pe biți. Aceștia sunt:

|  |  |
| --- | --- |
| `&` | ȘI (AND) |
| `\|` | SAU (OR) |
| `^` | SAU exclusiv (XOR) |
| `~` | Complement față de unu |
| `>>` | Deplasare la dreapta |
| `<<` | Deplasare la stânga |

*Figura 4.2, operatorii pe biți*

Observă dubla folosire a lui `&`, pentru „adresa lui” și acum pentru ȘI. Operația unară e întotdeauna „adresa lui”, iar operația binară e întotdeauna ȘI, așa că `a & b` **nu** s-ar referi la adresa lui `b`. Dacă ai vrea să faci un ȘI între `x` și `y`, să deplasezi rezultatul cu 2 poziții la stânga și să atribui rezultatul lui `z`, ai folosi:

```c
z = (x&y)<<2;
```

Să ne uităm la câteva exemple. Să presupunem că variabilele `X`, `Y` și `Z` sunt de tip `unsigned char`. `X` și `Y` au valorile 13, respectiv 134. În hex, asta înseamnă 0x0d și 0x86, cu tiparele de biți 00001101 și 10000110.

```c
Z = X<<3;	// Z is 01101000 or 0x68
Z = X>>1;	// Z is 00000110 or 0x06
Z = ~X;	// Z is 11110010 or 0xf2
Z = X|Y;	// Z is 10001111 or 0x8f
Z = X&Y;	// Z is 00000100 or 0x04
Z = X^Y;	// Z is 10001011 or 0x8b
```

## 4.5 Setarea, ștergerea și citirea biților din registre {#45-setting-clearing-and-reading-register-bits}

Operațiile pe biți pot părea oarecum misterioase pentru neinițiați, dar sunt de fapt folosite în mod curent. O folosire de prim rang este setarea, ștergerea și testarea anumitor biți din registre. Un exemplu ține de configurarea porturilor bidirecționale în modul de intrare sau de ieșire printr-un *registru de direcție a datelor*, prescurtat de obicei DDR. Fiecare bit din DDR reprezintă un anumit pin de ieșire. Un 1 logic ar putea indica modul de ieșire, iar un 0 logic ar indica modul de intrare. Presupunând că DDR e un registru pe 8 biți, dacă ai vrea să pui toți biții în afară de bitul 0 în modul de intrare, ai putea scrie[^2]:

```c
DDR = 0x01;	// set bit zero to output mode
```

Dacă mai târziu ai vrea să treci în modul de ieșire și biții 1 și 2, păstrând tot restul neatins, cel mai ușor e să faci un SAU cu biții pe care îi vrei:

```c
DDR = DDR | 0x06;
```

Operația de mai înainte se poate face cu prescurtarea folosită mai des:

```c
DDR |= 0x06;
```

Observă că acest cod nu afectează niciunul dintre ceilalți biți, așa că ei rămân în modul în care erau inițial. Apropo, un set de biți anume (cum e 0x06 de mai sus) e numit adesea *tipar de biți* sau *mască de biți*.

Ca să vezi dacă un anumit bit e setat, fă un ȘI în loc de SAU. Așadar, ca să vezi dacă bitul 1 din DDR e setat pentru modul de ieșire, ai putea folosi ceva de genul:

```c
if ( DDR & 0x02 ) 	// true if set
```

Ca să pui biți pe 0, trebuie să faci un ȘI cu o mască de biți care a fost complementată. Cu alte cuvinte, toate valorile de 1 și de 0 din tiparul de biți au fost inversate. Dacă vrem, de exemplu, să punem pe 0 biții 0 și 4, am complementa mai întâi tiparul de biți 0x11, obținând 0xee. Apoi facem ȘI-ul:

```c
DDR &= 0xee;
```

Adesea e mai ușor să folosești operatorul de complement logic pe tiparul de biți inițial și apoi să faci ȘI-ul:

```c
DDR &= (~0x11);
```

Dacă ai de-a face cu un singur bit, poți folosi operatorul de deplasare la stânga, așa că nici nu mai trebuie să te obosești să afli tiparul de biți în hex. Ca să pui bitul 3 din DDR pe 1 și apoi bitul 4 pe 0, ai putea folosi următoarele:

```c
DDR |=  (0x01<<3);
DDR &= ~(0x01<<4);
```

Operațiile acestea sunt atât de frecvente, încât sunt adesea apelate printr-o expandare inline, cu un `#define`.

## 4.6 #define {#46-define}

Foarte des e de dorit să folosești constante simbolice în locul valorilor propriu-zise. De exemplu, probabil ai prefera să folosești un simbol precum PI în locul numărului 3.14159. O poți face cu directiva de preprocesor `#define`. Directivele acestea se găsesc în mod normal în fișierele header (cum ar fi stdio.h sau math.h) sau la începutul unui modul de cod sursă C. Ai putea vedea ceva de genul:

```c
#define PI 3.14159
```

Odată ce compilatorul vede asta, de fiecare dată când dă peste simbolul `PI` îl va înlocui cu valoarea 3.14159. Directiva aceasta folosește o simplă substituție, dar poți face lucruri mult mai complicate decât atât. De exemplu, poți crea și ceva care arată ca o funcție:

```c
#define parallel((x),(y))	((x)*(y))/((x)+(y))
```

`x` și `y` servesc drept marcaje de poziție. Astfel, linia

```c
a = parallel( b, c );
```

se expandează în:

```c
a = (a*b)/(a+b);
```

De ce să faci asta? Pentru că e o *expandare inline*, adică un *macro*. Asta înseamnă că nu există costul suplimentar al unui apel de funcție și că operația se execută mai repede. În același timp, se citește ca o funcție, așa că un programator o urmărește mai ușor. OK, dar de ce toate parantezele în plus? Motivul e că `x` și `y` sunt marcaje de poziție, iar elementele acelea ar putea fi expresii, nu simple variabile. Dacă ai face așa, ai putea da de necaz:

```c
#define parallel(x,y)	x*y/(x+y)
```

Ce se întâmplă dacă x e o expresie, ca în exemplul următor?

```c
a = parallel(2+b,c);
```

Aceasta s-ar expanda în:

```c
a = 2+b*c/(2+b+c);
```

Pentru că înmulțirea se execută înaintea adunării, ajungi să aduni `2` la produsul dintre `b` și `c` *după* împărțire, ceea ce nu e același lucru cu a înmulți suma dintre `2` și `b` cu `c` și a împărți apoi rezultatul. Cu parantezele în plus, ordinea de execuție se păstrează.

Revenind la operațiile pe câmpuri de biți, iată câteva definiții utile pentru ceea ce par a fi funcții, dar sunt de fapt operații pe biți expandate inline:

```c
#define bitRead(value, bit)  (((value) >> (bit)) & 0x01)
#define bitSet(value, bit)   ((value) |= (1UL << (bit)))
#define bitClear(value, bit) ((value) &= ~(1UL << (bit)))
```

`1UL` înseamnă pur și simplu 1 exprimat ca unsigned long. În sfârșit, și `bit` ar putea fi definit ca simbol, ceea ce duce la un cod care arată bine și se documentează singur:

```c
#define LEDBIT 7

// more code here...

bitSet( DDR, LEDBIT );
```

Expandările `#define` pot deveni destul de încurcate, pentru că pot avea referințe imbricate. Asta înseamnă că un `#define` poate conține un simbol care e el însuși un `#define`. Urmărirea lor poate fi uneori puțin plictisitoare, dar până la urmă merită efortul. Ne vom uita la câteva mai încolo. Ține minte, sunt făcute ca să ușureze programarea de zi cu zi, nu ca să facă codul de neînțeles. Deocamdată, începe cu substituții simple de constante matematice. Sunt extrem de utile și ușor de folosit. Reține doar că, la microcontrolere, anumite registre și porturi primesc adesea nume simbolice, cum ar fi PORTB, ca să nu trebuiască să ții minte adresele lor numerice exacte. Regula e ca aceste constante simbolice să fie scrise CU MAJUSCULE.

## 4.7 Cuvinte cheie {#47-keywords}

Iată o listă a cuvintelor cheie din limbajul C:

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| `auto` | `break` | `case` | `char` | `const` |
| `continue` | `do` | `default` | `double` | `else` |
| `entry` | `extern` | `float` | `for` | `goto` |
| `if` | `int` | `long` | `register` | `return` |
| `sizeof` | `short` | `static` | `struct` | `switch` |
| `typedef` | `union` | `unsigned` | `volatile` | `while` |

*Figura 4.3, cuvintele cheie din limbajul C*

Pe destul de multe dintre ele le-am văzut deja. La unele pe care nu le-am văzut, probabil poți ghici la ce folosesc. După cum am spus mai devreme, C e un limbaj „suplu” (skinny)!

## 4.8 Exerciții {#48-exercises}

1. Scrie o linie de cod care afișează propoziția „The result is *x* volts”, unde *x* e valoarea dată de variabila în virgulă mobilă `output_voltage`.

2. Scrie o linie de cod care definește o constantă numită `RECIP2PI`, egală cu 1/(2π).

3. Scrie codul care determină numărul de bytes necesari pentru o variabilă numită `POWER_SUPPLY`.

4. Presupune că există variabila pe 8 biți `X`. Scrie codul care pune pe 1 MSB-ul (cel mai semnificativ bit), lăsând toți ceilalți biți neschimbați.

5. Presupune că există variabila pe 8 biți `Y`. Scrie codul care pune pe 1 LSB-ul (cel mai puțin semnificativ bit), lăsând toți ceilalți biți neschimbați.

6. Presupune că există variabila pe 8 biți `Z`. Scrie codul care pune pe 0 MSB-ul și LSB-ul, lăsând toți ceilalți biți neschimbați.

7. Presupune că există variabila pe 8 biți `W`. Scrie codul care complementează fiecare bit (schimbă 0 în 1 și 1 în 0).

8. Dacă `X` este 0x04 și `Y` este 0x09, cât fac a) `X|Y`, b) `X&Y`, c) `~X`, d) `0xf1&Y`?

9. Dacă `X` este 0xf0 și `Y` este 0x11, cât fac a) `X|Y`, b) `X&Y`, c) `~X`, d) `0xf1&Y`?

[^1]: Pe unele sisteme există și valori double pe 80 de biți și/sau întregi pe 64 de biți.

[^2]: În C, numărarea pozițiilor biților, ca la majoritatea secvențelor, începe de la poziția 0, nu de la poziția 1.
