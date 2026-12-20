# 14 Tipuri II: mult mai multe tipuri! {#14-types-ii-way-more-types}

Ne-am obișnuit cu tipurile `char`, `int` și `float`, dar a venit vremea să
ducem treaba la nivelul următor și să vedem ce mai avem pe acolo la
capitolul tipuri!

## 14.1 Întregi cu semn și fără semn {#141-signed-and-unsigned-integers}

Până acum am folosit `int` ca tip *cu semn* (signed), adică o valoare care
poate fi fie negativă, fie pozitivă. Dar C are și tipuri întregi speciale
*fără semn* (unsigned), care pot ține doar numere pozitive.

Tipurile astea sunt precedate de cuvântul cheie `unsigned`.

```c
int a;           // signed
signed int a;    // signed
signed a;        // signed, "shorthand" for "int" or "signed int", rare
unsigned int b;  // unsigned
unsigned c;      // unsigned, shorthand for "unsigned int"
```

De ce? De ce ai decide că vrei să ții doar numere pozitive?

Răspuns: poți pune numere mai mari într-o variabilă fără semn decât într-una
cu semn.

Dar de ce e așa?

Poți să te gândești la întregi ca fiind reprezentați printr-un anumit număr
de *biți*[^1]. Pe calculatorul meu, un `int` e reprezentat pe 64 de biți.

Și fiecare combinație de biți care sunt fie `1`, fie `0` reprezintă un
număr. Putem decide cum împărțim numerele astea.

La numerele cu semn, folosim (cam) jumătate din combinații ca să
reprezentăm numere negative și cealaltă jumătate ca să reprezentăm numere
pozitive.

La cele fără semn, folosim *toate* combinațiile ca să reprezentăm numere
pozitive.

Pe calculatorul meu, cu `int`-uri pe 64 de biți care folosesc
[complementul față de
doi](https://en.wikipedia.org/wiki/Two%27s_complement)[^2] ca să reprezinte
numerele fără semn, am următoarele limite pentru intervalul întregilor:

| Tip | Minim | Maxim |
| :--- | ---: | ---: |
| `int` | `-9,223,372,036,854,775,808` | `9,223,372,036,854,775,807` |
| `unsigned int` | `0` | `18,446,744,073,709,551,615` |

Observă că cel mai mare `unsigned int` pozitiv e cam de două ori mai mare
decât cel mai mare `int` pozitiv. Deci câștigi ceva flexibilitate aici.

## 14.2 Tipuri caracter {#142-character-types}

Îți amintești de `char`? Tipul în care putem ține un singur caracter?

```c
char c = 'B';

printf("%c\n", c);  // "B"
```

Am o veste șocantă pentru tine: de fapt e un întreg.

```c
char c = 'B';

// Change this from %c to %d:
printf("%d\n", c);  // 66 (!!)
```

În adâncul lui, `char` e doar un `int` mic, adică un întreg care ocupă
doar un singur byte de spațiu, ceea ce îi limitează intervalul la…

Aici specificația C devine un pic ciudată. Ne asigură că un `char` are un
singur byte, adică `sizeof(char) == 1`. Dar apoi, în C11 §3.6¶3, își dă
toată silința să spună:

> Un byte e format dintr-o secvență continuă de biți, *al căror număr e
> definit de implementare.*

Stai – ce? Unii dintre voi s-ar putea să fie obișnuiți cu ideea că un byte
are 8 biți, nu? Adică asta e un byte, nu? Iar răspunsul e: „Aproape sigur.”[^3]
Dar C e un limbaj vechi, iar mașinile de pe vremuri aveau, să zicem, o
părere mai *relaxată* despre câți biți intră într-un byte. Și de-a lungul
anilor, C a păstrat flexibilitatea asta.

Dar presupunând că bytes-ii tăi din C au 8 biți, cum au practic toate
mașinile din lume pe care le vei vedea vreodată, intervalul unui `char`
e…

– Ei bine, înainte să-ți pot spune, se pare că `char`-urile pot fi cu semn
sau fără semn, în funcție de compilator. Doar dacă nu specifici explicit.

În multe cazuri e în regulă să ai doar `char`, fiindcă nu-ți pasă de semnul
datelor. Dar dacă ai nevoie de `char`-uri cu semn sau fără semn, *trebuie*
să fii explicit:

```c
char a;           // Could be signed or unsigned
signed char b;    // Definitely signed
unsigned char c;  // Definitely unsigned
```

Bun, acum, în sfârșit, putem afla intervalul de numere dacă presupunem că
un `char` are 8 biți și că sistemul tău folosește reprezentarea în
complement față de doi, practic universală, pentru numerele cu semn și fără
semn[^4].

Deci, presupunând constrângerile astea, putem în sfârșit să ne aflăm
intervalele:

| Tipul `char` | Minim | Maxim |
| :--- | ---: | ---: |
| `signed char` | `-128` | `127` |
| `unsigned char` | `0` | `255` |

Iar intervalele pentru `char` sunt definite de implementare.

Stai să înțeleg bine. `char` e de fapt un număr, deci putem face calcule cu
el?

Da! Doar ai grijă să rămâi în intervalul unui `char`!

```c numbers
#include <stdio.h>

int main(void)
{
    char a = 10, b = 20;

    printf("%d\n", a + b);  // 30!
}
```

Dar caracterele constante alea între apostrofuri, cum e `'B'`? Cum au ele
o valoare numerică?

Și aici specificația e cam vagă, fiindcă C nu e gândit să
ruleze pe un singur tip de sistem.

Dar hai să presupunem deocamdată că setul tău de caractere se bazează pe
[ASCII](https://en.wikipedia.org/wiki/ASCII)[^5], măcar pentru primele 128
de caractere. În cazul ăsta, constanta caracter va fi convertită într-un
`char` a cărui valoare e aceeași cu valoarea ASCII a caracterului.

Cam mult dintr-o suflare. Hai să vedem un exemplu:

```c numbers
#include <stdio.h>

int main(void)
{
    char a = 10;
    char b = 'B';  // ASCII value 66

    printf("%d\n", a + b);  // 76!
}
```

Asta depinde de mediul de execuție și de [setul de caractere
folosit](https://en.wikipedia.org/wiki/List_of_information_system_character_sets)[^6].
Unul dintre cele mai populare seturi de caractere azi e
[Unicode](https://en.wikipedia.org/wiki/Unicode)[^7] (care e un superset al
lui ASCII), așa că pentru cifrele obișnuite 0-9, A-Z, a-z și semnele de
punctuație vei obține aproape sigur valorile ASCII.

## 14.3 Mai multe tipuri întregi: `short`, `long`, `long long` {#143-more-integer-types-short-long-long-long}

Până acum am folosit în general doar două tipuri întregi:

- `char`
- `int`

și abia am aflat despre variantele fără semn ale tipurilor întregi. Și am
aflat că `char` era în secret un `int` mic deghizat. Deci știm că
`int`-urile pot veni în mai multe dimensiuni în biți.

Dar mai sunt câteva tipuri întregi la care ar trebui să ne uităm, împreună
cu intervalele minime pe care le pot ține. (Implementarea ta are probabil
intervale mai largi decât cere specificația, dar intervalele de aici sunt
cele despre care poți fi **sigur** că sunt disponibile peste tot, în mod
portabil.)

Fișierul header `<limits.h>` definește macro-uri care țin intervalele
diverselor tipuri; bazează-te pe ele ca să fii sigur și *nu scrie niciodată
valorile astea de mână în cod și nu le presupune*.

Tipurile astea în plus sunt `short int`, `long int` și `long long int`.
De obicei, când folosesc tipurile astea, programatorii C lasă deoparte
partea cu `int` (de exemplu `long long`), iar compilatorul e perfect
mulțumit.

```c
// These two lines are equivalent:
long long int x;
long long x;

// And so are these:
short int x;
short x;
```

Hai să ne uităm la tipurile de date întregi și la dimensiunile lor, în
ordine crescătoare, grupate după semn. Încă o dată, limitele astea minime
și maxime sunt ce îți garantează specificația în mod portabil; sistemul
tău are probabil intervale mai largi.

| Tip | Minim de bytes | Valoare minimă | Valoare maximă |
| :--- | ---: | ---: | ---: |
| `char` | 1 | -128 sau 0 | 127 sau 255[^8] |
| `signed char` | 1 | -128 | 127 |
| `short` | 2 | -32768 | 32767 |
| `int` | 2 | -32768 | 32767 |
| `long` | 4 | -2147483648 | 2147483647 |
| `long long` | 8 | -9223372036854775808 | 9223372036854775807 |
| `unsigned char` | 1 | 0 | 255 |
| `unsigned short` | 2 | 0 | 65535 |
| `unsigned int` | 2 | 0 | 65535 |
| `unsigned long` | 4 | 0 | 4294967295 |
| `unsigned long long` | 8 | 0 | 18446744073709551615 |

Nu există tipul `long long long`. Nu poți să tot adaugi `long`-uri așa. Nu
fi caraghios.

> Fanii complementului față de doi poate au observat ceva ciudat la numerele
> astea. De ce, de exemplu, `signed char` se oprește la -127 în loc de -128?
> Ține minte: astea sunt doar minimele cerute de specificație. Unele
> reprezentări ale numerelor (cum e [semn și
> mărime](https://en.wikipedia.org/wiki/Signed_number_representations#Signed_magnitude_representation)[^9],
> în engleză sign and magnitude) se opresc la ±127.

Hai să facem același tabel pe sistemul meu pe 64 de biți, cu complement față
de doi, și să vedem ce iese:

| Tip | Bytes la mine | Valoare minimă | Valoare maximă |
| :--- | ---: | ---: | ---: |
| `char` | 1 | -128 | 127[^10] |
| `signed char` | 1 | -128 | 127 |
| `short` | 2 | -32768 | 32767 |
| `int` | 4 | -2147483648 | 2147483647 |
| `long` | 8 | -9223372036854775808 | 9223372036854775807 |
| `long long` | 8 | -9223372036854775808 | 9223372036854775807 |
| `unsigned char` | 1 | 0 | 255 |
| `unsigned short` | 2 | 0 | 65535 |
| `unsigned int` | 4 | 0 | 4294967295 |
| `unsigned long` | 8 | 0 | 18446744073709551615 |
| `unsigned long long` | 8 | 0 | 18446744073709551615 |

Așa e un pic mai rezonabil, dar vedem că sistemul meu are limite mai mari
decât minimele din specificație.

Deci care sunt macro-urile din `<limits.h>`?

| Tip | Macro pentru minim | Macro pentru maxim |
| :--- | :--- | :--- |
| `char` | `CHAR_MIN` | `CHAR_MAX` |
| `signed char` | `SCHAR_MIN` | `SCHAR_MAX` |
| `short` | `SHRT_MIN` | `SHRT_MAX` |
| `int` | `INT_MIN` | `INT_MAX` |
| `long` | `LONG_MIN` | `LONG_MAX` |
| `long long` | `LLONG_MIN` | `LLONG_MAX` |
| `unsigned char` | `0` | `UCHAR_MAX` |
| `unsigned short` | `0` | `USHRT_MAX` |
| `unsigned int` | `0` | `UINT_MAX` |
| `unsigned long` | `0` | `ULONG_MAX` |
| `unsigned long long` | `0` | `ULLONG_MAX` |

Observă că e ascunsă acolo o modalitate de a afla dacă un sistem folosește
`char`-uri cu semn sau fără semn. Dacă `CHAR_MAX == UCHAR_MAX`, atunci
trebuie să fie fără semn.

Mai observă că nu există macro pentru minim la variantele `unsigned` – minimul
lor e pur și simplu `0`.

## 14.4 Mai mult float: `double` și `long double` {#144-more-float-double-and-long-double}

Hai să vedem ce are de spus specificația despre numerele în virgulă mobilă,
în §5.2.4.2.2¶1-2:

> Următorii parametri sunt folosiți pentru a defini modelul fiecărui tip în
> virgulă mobilă:
>
> | Parametru | Definiție |
> | :--- | :--- |
> | $s$ | semnul ($\pm1$) |
> | $b$ | baza reprezentării exponentului (un întreg $> 1$) |
> | $e$ | exponentul (un întreg între un minim $e_{min}$ și un maxim $e_{max}$) |
> | $p$ | precizia (numărul de cifre în baza $b$ din mantisă) |
> | $f_k$ | întregi nenegativi mai mici decât $b$ (cifrele mantisei) |
>
> Un *număr în virgulă mobilă* ($x$) e definit prin următorul model:
>
> > $x=sb^e\sum\limits_{k=1}^p f_kb^{-k},$    $e_{min}\le e\le e_{max}$

Sper că asta ți-a lămurit totul.

Bine, bine. Hai să facem un pas înapoi și să vedem ce e practic.

Atenție: în secțiunea asta pomenim o grămadă de macro-uri. Le găsești în
header-ul `<float.h>`.

Numerele în virgulă mobilă sunt codificate într-o anumită secvență de biți
([formatul IEEE-754](https://en.wikipedia.org/wiki/IEEE_754)[^11] e extrem
de popular), în bytes.

Dacă intrăm un pic mai în detaliu, numărul e reprezentat, în esență, prin
*significand* (partea cu numărul – cifrele semnificative propriu-zise,
căreia i se mai spune uneori și *mantisă*) și *exponent*, care spune la ce
putere ridicăm cifrele. Amintește-ți că un exponent negativ poate face un
număr mai mic.

Imaginează-ți că folosim $10$ ca număr pe care îl ridicăm la un exponent.
Am putea reprezenta următoarele numere folosind o mantisă de $12345$ și
exponenții $-3$, $4$ și $0$ ca să codificăm următoarele valori în virgulă
mobilă:

$12345\times10^{-3}=12.345$

$12345\times10^4=123450000$

$12345\times10^0=12345$

Pentru toate numerele astea, mantisa rămâne aceeași. Singura diferență e
exponentul.

Pe mașina ta, baza exponentului e probabil $2$, nu $10$, fiindcă
calculatoarele iubesc binarul. Poți verifica afișând macro-ul
`FLT_RADIX`.

Deci avem un număr reprezentat pe un anumit număr de bytes, codificat
într-un anumit fel. Fiindcă există un număr limitat de combinații de biți,
se poate reprezenta un număr limitat de numere în virgulă mobilă.

Dar, mai exact, doar un anumit număr de cifre zecimale semnificative poate
fi reprezentat precis.

Cum obții mai multe? Poți folosi tipuri de date mai mari!

Și avem câteva. Pe `float` îl știm deja, dar pentru mai multă precizie
avem `double`. Iar pentru și mai multă precizie avem `long double` (care
n-are legătură cu `long int`, decât prin nume).

Specificația nu intră în detalii despre câți bytes de memorie ar trebui să
ocupe fiecare tip, dar pe sistemul meu putem vedea cum cresc dimensiunile
unele față de altele:

| Tip | `sizeof` |
| :--- | ---: |
| `float` | 4 |
| `double` | 8 |
| `long double` | 16 |

Deci fiecare dintre tipuri (pe sistemul meu) folosește biții ăia în plus
pentru mai multă precizie.

Dar despre *câtă* precizie vorbim aici? Câte numere zecimale pot fi
reprezentate de valorile astea?

Ei bine, C ne dă o grămadă de macro-uri în `<float.h>` care să ne ajute să
aflăm asta.

Devine un pic întortocheat dacă folosești un sistem în baza 2 (binar) ca
să stochezi numerele (adică practic toată lumea de pe planetă, probabil
inclusiv tu), dar ai răbdare cu mine cât ne lămurim.

### 14.4.1 Câte cifre zecimale? {#1441-how-many-decimal-digits}

Întrebarea de un milion de dolari e: „Câte cifre zecimale semnificative pot
stoca într-un anumit tip în virgulă mobilă astfel încât să obțin înapoi
același număr zecimal când îl afișez?”

Numărul de cifre zecimale pe care le poți stoca într-un tip în virgulă
mobilă și să obții sigur același număr înapoi când îl afișezi e dat de
macro-urile astea:

| Tip | Cifre zecimale pe care le poți stoca | Minim |
| :--- | ---: | ---: |
| `float` | `FLT_DIG` | 6 |
| `double` | `DBL_DIG` | 10 |
| `long double` | `LDBL_DIG` | 10 |

Pe sistemul meu, `FLT_DIG` e 6, deci pot fi sigur că, dacă afișez un
`float` cu 6 cifre, voi obține același lucru înapoi. (Ar putea fi mai multe
cifre – unele numere vor ieși corect cu mai multe cifre. Dar 6 sigur ies
înapoi.)

De exemplu, afișând `float`-uri după tiparul ăsta, cu tot mai multe cifre,
se pare că ajungem până la 8 cifre înainte să meargă ceva prost, dar după
aceea revenim la 7 cifre corecte.

```text
0.12345
0.123456
0.1234567
0.12345678
0.123456791  <-- Things start going wrong
0.1234567910
```

Hai să mai facem o demonstrație. În codul ăsta vom avea două `float`-uri,
amândouă cu numere care au `FLT_DIG` cifre zecimale semnificative[^12].
Apoi le adunăm, iar rezultatul ar trebui să aibă 12 cifre zecimale
semnificative. Dar asta e mai mult decât putem stoca într-un `float` și
recupera corect ca string – așa că vedem, când îl afișăm, că lucrurile
încep să meargă prost după a 7-a cifră semnificativă.

```c numbers
#include <stdio.h>
#include <float.h>

int main(void)
{
    // Both these numbers have 6 significant digits, so they can be
    // stored accurately in a float:

    float f = 3.14159f;
    float g = 0.00000265358f;

    printf("%.5f\n", f);   // 3.14159       -- correct!
    printf("%.11f\n", g);  // 0.00000265358 -- correct!

    // Now add them up
    f += g;                // 3.14159265358 is what f _should_ be

    printf("%.11f\n", f);  // 3.14159274101 -- wrong!
}
```

(Codul de mai sus are un `f` după constantele numerice – asta arată că
constanta e de tip `float`, spre deosebire de tipul implicit, `double`.
Mai multe despre asta mai târziu.)

Ține minte că `FLT_DIG` e numărul sigur de cifre pe care le poți stoca
într-un `float` și recupera corect.

Uneori s-ar putea să mai scoți una sau două în plus. Dar uneori vei
recupera doar `FLT_DIG` cifre. Lucrul sigur: dacă stochezi într-un `float`
orice număr de cifre până la `FLT_DIG` inclusiv, le vei recupera sigur
corect.

Deci asta e povestea. `FLT_DIG`. Sfârșit.

…Sau nu?

### 14.4.2 Conversia în zecimal și înapoi {#1442-converting-to-decimal-and-back}

Dar să stochezi un număr în baza 10 într-un număr în virgulă mobilă și să-l
scoți înapoi e doar jumătate din poveste.

Se pare că numerele în virgulă mobilă pot codifica numere care au nevoie
de mai multe zecimale ca să fie afișate complet. Doar că numărul tău
zecimal mare s-ar putea să nu corespundă unuia dintre numerele alea.

Adică, atunci când te uiți la numerele în virgulă mobilă, de la unul la
următorul, există un gol. Dacă încerci să codifici un număr zecimal din
golul ăla, se va folosi cel mai apropiat număr în virgulă mobilă. De asta
poți codifica doar `FLT_DIG` cifre într-un `float`.

Dar ce facem cu numerele în virgulă mobilă care *nu* sunt în gol? Câte
zecimale îți trebuie ca să le afișezi precis?

Un alt mod de a pune întrebarea e: pentru un număr în virgulă mobilă
oarecare, câte cifre zecimale trebuie să păstrez dacă vreau să convertesc
numărul zecimal înapoi într-un număr în virgulă mobilă identic? Adică, câte
cifre trebuie să afișez în baza 10 ca să recuperez **toate** cifrele în
baza 2 din numărul original?

Uneori pot fi doar câteva. Dar, ca să fii sigur, vei vrea să convertești în
zecimal cu un anumit număr sigur de zecimale. Numărul ăsta e codificat în
următoarele macro-uri:

| Macro | Descriere |
| --- | --- |
| `FLT_DECIMAL_DIG` | Numărul de cifre zecimale codificate într-un `float`. |
| `DBL_DECIMAL_DIG` | Numărul de cifre zecimale codificate într-un `double`. |
| `LDBL_DECIMAL_DIG` | Numărul de cifre zecimale codificate într-un `long double`. |
| `DECIMAL_DIG` | La fel ca la codificarea cea mai largă, `LDBL_DECIMAL_DIG`. |

Hai să vedem un exemplu în care `DBL_DIG` e 15 (deci atât putem avea
într-o constantă), dar `DBL_DECIMAL_DIG` e 17 (deci trebuie să convertim în
17 cifre zecimale ca să păstrăm toți biții `double`-ului original).

Hai să-i atribuim lui `x` numărul cu 15 cifre semnificative
`0.123456789012345` și lui `y` numărul cu o cifră semnificativă
`0.0000000000000006`.

```text
x is exact: 0.12345678901234500    Printed to 17 decimal places
y is exact: 0.00000000000000060
```

Dar hai să le adunăm. Ar trebui să dea `0.1234567890123456`, dar asta
înseamnă mai mult decât `DBL_DIG`, deci s-ar putea întâmpla lucruri
ciudate… hai să vedem:

```text
x + y not quite right: 0.12345678901234559    Should end in 4560!
```

Asta primim dacă afișăm mai mult de `DBL_DIG`, nu? Dar uită-te la asta…
numărul de mai sus poate fi reprezentat exact așa cum e!

Dacă îi atribuim lui `z` valoarea `0.12345678901234559` (17 cifre) și o
afișăm, obținem:

```text
z is exact: 0.12345678901234559   17 digits correct! More than DBL_DIG!
```

Dacă l-am fi trunchiat pe `z` la 15 cifre, n-ar mai fi fost același număr.
De asta, ca să păstrăm toți biții unui `double`, avem nevoie de
`DBL_DECIMAL_DIG`, nu doar de mai micul `DBL_DIG`.

Acestea fiind spuse, e clar că, atunci când ne jucăm cu numere zecimale în
general, nu e sigur să afișăm mai mult de `FLT_DIG`, `DBL_DIG` sau
`LDBL_DIG` cifre, dacă vrem ca rezultatul să aibă sens în raport cu
numerele originale în baza 10 și cu orice calcule ulterioare.

Dar când convertești din `float` într-o reprezentare zecimală și *înapoi*
în `float`, folosește neapărat `FLT_DECIMAL_DIG`, ca toți biții să fie
păstrați exact.

## 14.5 Tipurile constantelor numerice {#145-constant-numeric-types}

Când scrii un număr constant, cum e `1234`, el are un tip. Dar ce tip?
Hai să vedem cum decide C ce tip are constanta și cum îl forțăm să aleagă
un anumit tip.

### 14.5.1 Hexazecimal și octal {#1451-hexadecimal-and-octal}

Pe lângă bunul și bătrânul zecimal, cum îl cocea bunica, C acceptă și
constante în alte baze.

Dacă începi un număr cu `0x`, e citit ca număr hexazecimal:

```c
int a = 0x1A2B;   // Hexadecimal
int b = 0x1a2b;   // Case doesn't matter for hex digits

printf("%x", a);  // Print a hex number, "1a2b"
```

Dacă începi un număr cu `0`, e citit ca număr octal:

```c
int a = 012;

printf("%o\n", a);  // Print an octal number, "12"
```

Asta e o problemă mai ales pentru programatorii începători care încearcă să
completeze numerele zecimale la stânga cu `0`, ca să le alinieze frumos,
și schimbă din neatenție baza numărului:

```c
int x = 11111;  // Decimal 11111
int y = 00111;  // Decimal 73 (Octal 111)
int z = 01111;  // Decimal 585 (Octal 1111)
```

#### 14.5.1.1 O notă despre binar {#14511-a-note-on-binary}

O extensie neoficială[^13] din multe compilatoare C îți permite să scrii
un număr binar cu prefixul `0b`:

```c
int x = 0b101010;    // Binary 101010

printf("%d\n", x);   // Prints 42 decimal
```

Nu există niciun specificator de format pentru `printf()` care să afișeze
un număr în binar. Trebuie să-l afișezi caracter cu caracter, cu
operatori pe biți.

### 14.5.2 Constante întregi {#1452-integer-constants}

Poți forța o constantă întreagă să aibă un anumit tip adăugându-i un sufix
care indică tipul.

Vom face câteva atribuiri ca demonstrație, dar de cele mai multe ori
programatorii lasă sufixele deoparte, în afară de cazul în care trebuie să
fie preciși. Compilatorul se pricepe destul de bine să se asigure că
tipurile sunt compatibile.

```c
int           x = 1234;
long int      x = 1234L;
long long int x = 1234LL

unsigned int           x = 1234U;
unsigned long int      x = 1234UL;
unsigned long long int x = 1234ULL;
```

Sufixul poate fi cu literă mare sau mică. Iar `U` și `L` sau `LL` pot
apărea în orice ordine.

| Tip | Sufix |
| :--- | :--- |
| `int` | Niciunul |
| `long int` | `L` |
| `long long int` | `LL` |
| `unsigned int` | `U` |
| `unsigned long int` | `UL` |
| `unsigned long long int` | `ULL` |

Am spus în tabel că „fără sufix” înseamnă `int`… dar de fapt e mai
complicat de atât.

Deci ce se întâmplă când ai un număr fără sufix, cum e:

```c
int x = 1234;
```

Ce tip are?

În general, C va alege cel mai mic tip, de la `int` în sus, care poate ține
valoarea.

Dar, mai exact, asta depinde și de baza numărului (zecimal, hexazecimal sau
octal).

Specificația are un tabel grozav care arată ce tip se folosește pentru ce
valoare fără sufix. De fapt, o să-l copiez pe tot chiar aici.

C11 §6.4.4.1¶5 spune: „Tipul unei constante întregi este primul tip din
lista corespunzătoare în care valoarea ei poate fi reprezentată.”

Și apoi arată tabelul ăsta:

| Sufix | Constantă zecimală | Constantă octală sau<br>hexazecimală |
| :--- | :--- | :--- |
| niciunul | `int`<br>`long int` | `int`<br>`unsigned int`<br>`long int`<br>`unsigned long int`<br>`long long int`<br>`unsigned long long int` |
| `u` sau `U` | `unsigned int`<br>`unsigned long int`<br>`unsigned long long int` | `unsigned int`<br>`unsigned long int`<br>`unsigned long long int` |
| `l` sau `L` | `long int`<br>`long long int` | `long int`<br>`unsigned long int`<br>`long long int`<br>`unsigned long long int` |
| Atât `u` sau `U`<br>cât și `l` sau `L` | `unsigned long int`<br>`unsigned long long int` | `unsigned long int`<br>`unsigned long long int` |
| `ll` sau `LL` | `long long int` | `long long int`<br>`unsigned long long int` |
| Atât `u` sau `U`<br>cât și `ll` sau `LL` | `unsigned long long int` | `unsigned long long int` |

Asta înseamnă că, de exemplu, dacă scrii un număr ca `123456789U`, C va
vedea mai întâi dacă poate fi `unsigned int`. Dacă nu încape acolo, va
încerca `unsigned long int`. Și apoi `unsigned long long int`. Va folosi cel
mai mic tip care poate ține numărul.

### 14.5.3 Constante în virgulă mobilă {#1453-floating-point-constants}

Ai crede că o constantă în virgulă mobilă cum e `1.23` are tipul implicit
`float`, nu?

Surpriză! Se pare că numerele în virgulă mobilă fără sufix sunt de tip
`double`! La mulți ani, cu întârziere!

O poți forța să fie de tip `float` adăugând un `f` (sau `F` – nu contează
dacă e literă mare sau mică). O poți forța să fie de tip `long double`
adăugând `l` (sau `L`).

| Tip | Sufix |
| :--- | :--- |
| `float` | `F` |
| `double` | Niciunul |
| `long double` | `L` |

De exemplu:

```c
float x       = 3.14f;
double x      = 3.14;
long double x = 3.14L;
```

Dar tot timpul ăsta am făcut doar așa, nu?

```c
float x = 3.14;
```

Nu e cel din stânga un `float` și cel din dreapta un `double`? Ba da! Dar C
se descurcă destul de bine cu conversiile numerice automate, așa că e mai
obișnuit să ai o constantă în virgulă mobilă fără sufix decât cu sufix.
Mai multe despre asta mai târziu.

#### 14.5.3.1 Notația științifică {#14531-scientific-notation}

Îți amintești când am vorbit mai devreme despre cum un număr în virgulă
mobilă poate fi reprezentat printr-o mantisă, o bază și un exponent?

Ei bine, există un mod des folosit de a scrie un astfel de număr, arătat
aici urmat de echivalentul lui mai ușor de recunoscut, care e ce obții când
chiar faci calculul:

$1.2345\times10^3 = 1234.5$

Scrierea numerelor în forma $s\times b^e$ se numește [*notație
științifică*](https://en.wikipedia.org/wiki/Scientific_notation)[^14]. În
C, numerele astea se scriu folosind „notația E”, deci următoarele sunt
echivalente:

| Notație științifică | Notația E |
| :--- | :--- |
| $1.2345\times10^{-3}=0.0012345$ | `1.2345e-3` |
| $1.2345\times10^8=123450000$ | `1.2345e+8` |

Poți afișa un număr în notația asta cu `%e`:

```c
printf("%e\n", 123456.0);  // Prints 1.234560e+05
```

Câteva lucruri amuzante despre notația științifică:

- Nu trebuie să le scrii cu o singură cifră înaintea punctului zecimal.
  Pot sta oricâte cifre în față.

  ```c
  double x = 123.456e+3;  // 123456
  ```

  Totuși, când îl afișezi, exponentul va fi schimbat astfel încât să fie
  o singură cifră înaintea punctului zecimal.

- Plusul din exponent poate fi omis, fiindcă e implicit, dar din ce am
  văzut eu, asta e rar în practică.

  ```c
  1.2345e10 == 1.2345e+10
  ```

- Poți pune sufixele `F` sau `L` la constantele în notația E:

  ```c
  1.2345e10F
  1.2345e10L
  ```

#### 14.5.3.2 Constante hexazecimale în virgulă mobilă {#14532-hexadecimal-floating-point-constants}

Dar stai, că mai e de plutit în virgulă mobilă!

Se pare că există și constante hexazecimale în virgulă mobilă!

Merg asemănător cu numerele zecimale în virgulă mobilă, dar încep cu un
`0x`, exact ca numerele întregi.

Partea delicată e că *trebuie* să specifici un exponent, iar exponentul ăsta dă o
putere a lui 2. Adică: $2^x$.

Și apoi folosești un `p` în loc de `e` când scrii numărul:

Deci `0xa.1p3` e $10.0625\times2^3 == 80.5$.

Când folosim constante hexazecimale în virgulă mobilă, putem afișa notația
științifică hexazecimală cu `%a`:

```c
double x = 0xa.1p3;

printf("%a\n", x);  // 0x1.42p+6
printf("%f\n", x);  // 80.500000
```

[^1]: „Bit” vine de la *binary digit* (cifră binară). Binarul e doar un alt
    mod de a reprezenta numerele. În loc de cifrele 0-9, cu care suntem
    obișnuiți, are cifrele 0-1.

[^2]: <https://en.wikipedia.org/wiki/Two%27s_complement>

[^3]: Termenul folosit în industrie pentru o secvență de exact 8 biți, fără
    discuție, e *octet*.

[^4]: În general, dacă ai un număr în complement față de doi pe $n$ biți,
    intervalul cu semn e de la $-2^{n-1}$ la $2^{n-1}-1$. Iar intervalul
    fără semn e de la $0$ la $2^n-1$.

[^5]: <https://en.wikipedia.org/wiki/ASCII>

[^6]: <https://en.wikipedia.org/wiki/List_of_information_system_character_sets>

[^7]: <https://en.wikipedia.org/wiki/Unicode>

[^8]: Depinde dacă un `char` e implicit `signed char` sau `unsigned char`

[^9]: <https://en.wikipedia.org/wiki/Signed_number_representations#Signed_magnitude_representation>

[^10]: `char`-ul meu e cu semn.

[^11]: <https://en.wikipedia.org/wiki/IEEE_754>

[^12]: Programul ăsta rulează cum spun comentariile lui pe un sistem cu
    `FLT_DIG` egal cu `6` care folosește numere în virgulă mobilă IEEE-754
    în baza 2. Altfel, s-ar putea să obții alt rezultat.

[^13]: Mă surprinde foarte tare că C încă nu are asta în specificație. În
    documentul C99 Rationale, ei scriu: „O propunere de a adăuga constante
    binare a fost respinsă din cauza lipsei de precedent și a utilității
    insuficiente.” Ceea ce pare cam caraghios, având în vedere alte
    facilități pe care le-au îndesat acolo, ca să fie de toate (kitchen-sinked)!
    Pun pariu că una dintre versiunile următoare o să aibă asta.

[^14]: <https://en.wikipedia.org/wiki/Scientific_notation>
