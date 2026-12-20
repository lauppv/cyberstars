# 27 Unicode, caractere wide și toate cele {#27-unicode-wide-characters-and-all-that}

Înainte să începem, reține că ăsta e un domeniu în care limbajul C încă se
dezvoltă activ, în timp ce încearcă să treacă de niște, ăăă, *dureri de
creștere*. Acum că a apărut C23, e probabil să vină actualizări aici.

Pe cei mai mulți oameni îi interesează, în principiu, întrebarea înșelător de
simplă: „Cum folosesc setul de caractere cutare în C?” Ajungem și acolo. Dar,
cum o să vedem, s-ar putea să meargă deja pe sistemul tău. Sau s-ar putea să
trebuiască să apelezi la o bibliotecă terță.

O să vorbim despre o mulțime de lucruri în capitolul ăsta – unele nu țin de
platformă, iar altele sunt specifice lui C.

Hai să facem mai întâi o schiță a ce o să studiem:

- Context despre Unicode
- Context despre codificarea caracterelor
- Seturile de caractere sursă și de execuție
- Cum folosești Unicode și UTF-8
- Cum folosești alte tipuri de caractere, precum `wchar_t`, `char16_t` și `char32_t`

Hai să ne aruncăm în ele!

## 27.1 Ce e Unicode? {#271-what-is-unicode}

Pe vremuri, în SUA și în mare parte din lume era la modă să folosești o
codificare pe 7 sau pe 8 biți pentru caracterele din memorie. Asta însemna că
puteam avea în total 128 sau 256 de caractere (inclusiv cele care nu se pot
afișa). Asta mergea bine într-o lume centrată pe SUA, dar se pare că mai există
și alte alfabete pe acolo – cine ar fi crezut? Chineza are peste 50.000 de
caractere, iar astea nu încap într-un byte.

Așa că oamenii au născocit tot felul de moduri alternative de a-și reprezenta
propriile seturi de caractere. Și asta era în regulă, dar s-a transformat
într-un coșmar de compatibilitate.

Ca să scăpăm de el, s-a inventat Unicode. Un singur set de caractere care să le
stăpânească pe toate. Se întinde (practic) la infinit, așa că n-o să rămânem
niciodată fără loc pentru caractere noi. Are chineză, latină, greacă, scriere
cuneiformă, simboluri de șah, emoji… cam tot, sincer! Și se adaugă mereu altele!

## 27.2 Codurile (code points) {#272-code-points}

Vreau să vorbesc aici despre două concepte. E derutant pentru că amândouă sunt
numere… numere diferite pentru același lucru. Dar ai răbdare cu mine.

Hai să definim, mai lejer, *codul* (code point) ca fiind o valoare numerică ce
reprezintă un caracter. (Codurile pot reprezenta și caractere de control care
nu se afișează, dar presupune doar că mă refer la ceva precum litera „B” sau
caracterul „π”.)

Fiecare cod reprezintă un caracter unic. Și fiecare caracter are asociat un cod
numeric unic.

De exemplu, în Unicode, valoarea numerică 66 reprezintă „B”, iar 960 reprezintă
„π”. Alte corespondențe de caractere, care nu sunt Unicode, folosesc posibil
alte valori, dar hai să le uităm și să ne concentrăm pe Unicode, viitorul!

Deci ăsta e un lucru: există un număr care reprezintă fiecare caracter. În
Unicode, numerele astea merg de la 0 la peste 1 milion.

Ai prins?

Pentru că suntem pe cale să dăm un pic peste cap totul.

## 27.3 Codificarea {#273-encoding}

Dacă îți amintești, un byte de 8 biți poate ține valori de la 0 la 255,
inclusiv. Asta e grozav pentru „B”, care e 66 – încape într-un byte. Dar „π” e
960, iar ăsta nu încape într-un byte! Ne mai trebuie un byte. Cum stocăm toate
astea în memorie? Sau ce facem cu numere mai mari, precum 195.024? Ăsta o să aibă
nevoie de mai mulți bytes ca să fie ținut.

Marea întrebare: cum sunt reprezentate numerele astea în memorie? Asta e ceea ce
numim *codificarea* (encoding) caracterelor.

Deci avem două lucruri: unul e codul, care ne spune practic numărul de serie al
unui anumit caracter. Și avem codificarea, care ne spune cum o să reprezentăm
numărul ăla în memorie.

Există o grămadă de codificări. Îți poți inventa chiar acum una a ta, dacă
vrei[^1]. Dar o să ne uităm la câteva codificări foarte des întâlnite care se
folosesc cu Unicode.

| Codificare | Descriere |
| :---: | :--- |
| UTF-8 | O codificare orientată pe bytes, care folosește un număr variabil de bytes pentru fiecare caracter. Pe asta s-o folosești. |
| UTF-16 | O codificare cu 16 biți pe caracter[^2]. |
| UTF-32 | O codificare cu 32 de biți pe caracter. |

La UTF-16 și UTF-32 contează ordinea bytes-ilor, așa că s-ar putea să vezi
UTF-16BE pentru big-endian și UTF-16LE pentru little-endian. La fel și pentru
UTF-32. Tehnic, dacă nu e specificat, ar trebui să presupui big-endian. Dar,
pentru că Windows folosește intens UTF-16 și e little-endian, uneori se
presupune asta[^3].

Hai să ne uităm la câteva exemple. O să scriu valorile în hex, pentru că asta
înseamnă exact două cifre pe fiecare byte de 8 biți și e mai ușor să vezi cum
sunt aranjate lucrurile în memorie.

| Caracter | Cod | UTF-16BE | UTF-32BE | UTF-16LE | UTF-32LE | UTF-8 |  |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `A` | 41 | 0041 | 00000041 | 4100 | 41000000 | 41 |  |
| `B` | 42 | 0042 | 00000042 | 4200 | 42000000 | 42 |  |
| `~` | 7E | 007E | 0000007E | 7E00 | 7E000000 | 7E |  |
| `π` | 3C0 | 03C0 | 000003C0 | C003 | C0030000 | CF80 |  |
| `€` | 20AC | 20AC | 000020AC | AC20 | AC200000 | E282AC |  |

Caută tiparele de acolo. Observă că UTF-16BE și UTF-32BE sunt pur și simplu
codul reprezentat direct ca valori pe 16 și 32 de biți[^4].

Little-endian e la fel, doar că bytes-ii sunt în ordine little-endian.

Apoi avem UTF-8 la final. Mai întâi, poate observi că codurile de un singur byte
sunt reprezentate ca un singur byte. Asta e drăguț. Poate observi și că coduri
diferite ocupă un număr diferit de bytes. E o codificare cu lățime variabilă.

Deci, imediat ce trecem de o anumită valoare, UTF-8 începe să folosească bytes
în plus ca să stocheze valorile. Și nici nu par să aibă vreo legătură cu
valoarea codului.

[Detaliile codificării UTF-8](https://en.wikipedia.org/wiki/UTF-8)[^5] depășesc
scopul acestui ghid, dar e destul să știi că are un număr variabil de bytes pe
fiecare cod și că valorile bytes-ilor ăstora nu se potrivesc cu codul *decât la
primele 128 de coduri*. Dacă chiar vrei să afli mai multe, [Computerphile are un
video grozav despre UTF-8 cu Tom
Scott](https://www.youtube.com/watch?v=MijmeoH9LT4)[^6].

Ultima parte e un lucru simpatic la Unicode și UTF-8 dintr-o perspectivă
nord-americană: e retrocompatibil cu codificarea ASCII pe 7 biți! Deci, dacă ești
obișnuit cu ASCII, UTF-8 e la fel! Orice document codificat în ASCII e codificat
și în UTF-8! (Dar nu și invers, evident.)

Probabil că mai ales ultimul punct, mai mult decât oricare altul, face ca UTF-8
să cucerească lumea.

## 27.4 Seturile de caractere sursă și de execuție {#274-source-and-execution-character-sets}

Când programezi în C, sunt în joc (cel puțin) trei seturi de caractere:

- Cel în care stă codul tău pe disc.
- Cel în care îl traduce compilatorul
  chiar când începe compilarea (*setul de caractere sursă*). Ăsta poate fi
  la fel cu cel de pe disc, sau poate nu.
- Cel în care compilatorul traduce
  setul de caractere sursă pentru execuție (*setul de caractere de
  execuție*). Ăsta poate fi la fel cu setul de caractere sursă, sau poate
  nu.

Compilatorul tău are probabil opțiuni ca să alegi seturile astea de caractere
la compilare.

Setul de caractere de bază, atât pentru sursă, cât și pentru execuție, va
conține următoarele caractere:

```text
A B C D E F G H I J K L M
N O P Q R S T U V W X Y Z
a b c d e f g h i j k l m
n o p q r s t u v w x y z
0 1 2 3 4 5 6 7 8 9
! " # % & ' ( ) * + , - . / :
; < = > ? [ \ ] ^ _ { | } ~
space tab vertical-tab
form-feed end-of-line
```

Astea sunt caracterele pe care le poți folosi în codul sursă rămânând 100%
portabil.

Setul de caractere de execuție va avea în plus caractere pentru alertă
(sonerie/clipire), backspace, carriage return și newline.

Dar cei mai mulți oameni nu merg până la extremă și își folosesc liniștiți
seturile de caractere extinse în sursă și în executabil, mai ales acum, când
Unicode și UTF-8 devin tot mai răspândite. Adică, setul de caractere de bază nu
permite nici măcar `@`, `$` sau `` ` ``!

Mai ales, e o corvoadă (deși se poate cu secvențe escape) să introduci caractere
Unicode folosind doar setul de caractere de bază.

## 27.5 Unicode în C {#275-unicode-in-c}

Înainte să intru în codificarea din C, hai să vorbim despre Unicode din punctul
de vedere al codurilor. Există în C un mod de a specifica caractere Unicode, iar
compilatorul le va traduce în setul de caractere de execuție[^7].

Deci cum facem asta?

Ce zici de simbolul euro, codul 0x20AC? (L-am scris în hex pentru că ambele
moduri de a-l reprezenta în C cer hex.) Cum îl putem pune în codul nostru C?

Folosește secvența escape `\u` ca să-l pui într-un string, de ex. `"\u20AC"`
(nu contează dacă cifrele hex sunt mari sau mici). Trebuie să pui **exact
patru** cifre hex după `\u`, completând cu zerouri în față dacă e nevoie.

Iată un exemplu:

```c
char *s = "\u20AC1.23";

printf("%s\n", s);  // €1.23
```

Deci `\u` merge pentru codurile Unicode pe 16 biți, dar ce facem cu cele mai
mari de 16 biți? Pentru ele ne trebuie majuscule: `\U`.

De exemplu:

```c
char *s = "\U0001D4D1";

printf("%s\n", s);  // Prints a mathematical letter "B"
```

E la fel ca `\u`, doar că pe 32 de biți în loc de 16. Astea sunt echivalente:

```c
\u03C0
\U000003C0
```

Din nou, astea sunt traduse în setul de caractere de execuție în timpul
compilării. Ele reprezintă coduri Unicode, nu o anumită codificare. Mai mult,
dacă un cod Unicode nu poate fi reprezentat în setul de caractere de execuție,
compilatorul poate face ce vrea cu el.

Acum, poate te întrebi de ce nu poți face pur și simplu asta:

```c
char *s = "€1.23";

printf("%s\n", s);  // €1.23
```

Și probabil că poți, cu un compilator modern. Setul de caractere sursă va fi
tradus pentru tine de compilator în setul de caractere de execuție. Dar
compilatoarele au voie să se dea bătute dacă găsesc caractere care nu sunt în
setul lor de caractere extins, iar simbolul € sigur nu e în setul de caractere
de bază.

Avertisment din specificație: nu poți folosi `\u` sau `\U` ca să codifici coduri
sub 0xA0, cu excepția lui 0x24 (`$`), 0x40 (`@`) și 0x60 (`` ` ``) – da, exact
trio-ul de semne de punctuație obișnuite care lipsesc din setul de caractere de
bază. Se pare că restricția asta e relaxată în următoarea versiune a
specificației.

În sfârșit, le poți folosi și în identificatorii din codul tău, cu niște
restricții. Dar nu vreau să intru în asta aici. În capitolul ăsta ne ocupăm doar
de lucrul cu string-uri.

Și cam asta e tot despre Unicode în C (în afară de codificare).

## 27.6 O notă rapidă despre UTF-8 înainte s-o luăm pe arătură {#276-a-quick-note-on-utf-8-before-we-swerve-into-the-weeds}

Se poate ca fișierul tău sursă de pe disc, caracterele sursă extinse și
caracterele de execuție extinse să fie toate în format UTF-8. Iar bibliotecile
pe care le folosești să se aștepte la UTF-8. Ăsta e viitorul glorios cu UTF-8
peste tot.

Dacă așa stau lucrurile și nu te deranjează să nu fii portabil pe sistemele care
nu sunt așa, atunci mergi pe mâna asta. Bagă caractere Unicode în sursă și în
date după pofta inimii. Folosește string-uri C obișnuite și fii fericit.

O mulțime de lucruri vor merge pur și simplu (deși neportabil), pentru că
string-urile UTF-8 pot fi terminate în siguranță cu NUL, exact ca orice alt
string C. Dar poate că pierderea portabilității în schimbul unui lucru mai ușor
cu caracterele e un compromis care pentru tine merită.

Există totuși câteva capcane:

- Lucruri precum `strlen()` raportează numărul de bytes dintr-un string, nu
  neapărat numărul de caractere. (Funcția `mbstowcs()` returnează numărul de
  caractere dintr-un string când îl convertești în caractere wide. POSIX
  extinde asta ca să poți da `NULL` ca prim argument dacă vrei doar numărul de
  caractere.)

- Următoarele nu vor merge cum trebuie cu caractere de mai mult de un
  byte: `strtok()`, `strchr()` (folosește `strstr()` în schimb), funcțiile de tipul `strspn()`, `toupper()`, `tolower()`, funcțiile de tipul `isalpha()` și probabil și altele. Ferește-te de orice
  lucrează pe bytes.

- Variantele lui `printf()` îți dau un
  mod de a afișa doar un anumit număr de bytes dintr-un string[^8]. Vrei să te asiguri că afișezi
  numărul corect de bytes, ca să te oprești la granița unui caracter.

- Dacă vrei să aloci cu `malloc()` spațiu
  pentru un string sau să declari un array de `char`-uri pentru el, ține minte
  că mărimea maximă ar putea fi mai mare decât te așteptai. Fiecare caracter
  poate ocupa până la `MB_LEN_MAX` bytes (din
  `<limits.h>`) – cu excepția caracterelor din setul de caractere de bază, care
  au garantat un singur byte.

Și probabil altele pe care nu le-am descoperit încă. Spune-mi ce capcane mai
sunt pe acolo…

## 27.7 Tipuri diferite de caractere {#277-different-character-types}

Vreau să introduc mai multe tipuri de caractere. Suntem obișnuiți cu `char`, nu?

Dar asta e prea ușor. Hai să facem lucrurile mult mai grele! Ura!

### 27.7.1 Caractere multibyte {#2771-multibyte-characters}

În primul rând, vreau să-ți schimb, poate, felul în care te gândești la ce e un
string (un array de `char`-uri). Astea sunt *string-uri multibyte* alcătuite din
*caractere multibyte*.

Exact – string-ul tău obișnuit de caractere e multibyte. Când cineva spune
„string C”, se referă la „string C multibyte”.

Chiar dacă un anumit caracter din string are doar un byte, sau dacă un string e
alcătuit numai din caractere de câte un byte, el tot se numește string
multibyte.

De exemplu:

```c
char c[128] = "Hello, world!";  // Multibyte string
```

Ce spunem aici e că un anumit caracter care nu e în setul de caractere de bază
poate fi alcătuit din mai mulți bytes. Până la `MB_LEN_MAX` (din `<limits.h>`).
Sigur, pe ecran arată ca un singur caracter, dar poate avea mai mulți bytes.

Poți arunca și valori Unicode acolo, cum am văzut mai devreme:

```c
char *s = "\u20AC1.23";

printf("%s\n", s);  // €1.23
```

Dar aici intrăm în niște ciudățenii, pentru că uite asta:

```c
char *s = "\u20AC1.23";  // €1.23

printf("%zu\n", strlen(s));  // 7!
```

Lungimea string-ului `"€1.23"` e `7`?! Da! Ei bine, pe sistemul meu, da! Ține
minte că `strlen()` returnează numărul de bytes din string, nu numărul de
caractere. (Când ajungem la „caractere wide”, în curând, o să vedem un mod de a
afla numărul de caractere din string.)

Reține că, deși C permite constante `char` multibyte individuale (spre deosebire
de `char*`), comportamentul lor diferă de la o implementare la alta și
compilatorul tău s-ar putea să dea un avertisment pentru ele.

GCC, de exemplu, dă un avertisment despre constante caracter cu mai multe
caractere pentru următoarele două linii (și, pe sistemul meu, afișează
codificarea UTF-8):

```c
printf("%x\n", '€');
printf("%x\n", '\u20ac');
```

### 27.7.2 Caractere wide {#2772-wide-characters}

Dacă nu ești un caracter multibyte, atunci ești un *caracter wide* (wide
character).

Un caracter wide e o singură valoare care poate reprezenta în mod unic orice
caracter din locale-ul curent. E analog cu codurile Unicode. Dar s-ar putea să
nu fie. Sau s-ar putea să fie.

Practic, pe când string-urile de caractere multibyte sunt array-uri de bytes,
string-urile de caractere wide sunt array-uri de *caractere*. Așa că poți începe
să gândești caracter cu caracter, nu byte cu byte (iar varianta din urmă devine
foarte încâlcită când caracterele încep să ocupe un număr variabil de bytes).

Caracterele wide pot fi reprezentate prin mai multe tipuri, dar cel care iese
cel mai mult în evidență e `wchar_t`. E cel principal. E ca `char`, doar că
wide.

Poate te întrebi: dacă nu poți ști dacă e Unicode sau nu, cât de multă
flexibilitate îți mai dă asta când scrii cod? `wchar_t` deschide câteva dintre
ușile astea, pentru că există un set bogat de funcții pe care le poți folosi ca
să lucrezi cu string-uri `wchar_t` (să afli lungimea etc.) fără să-ți pese de
codificare.

## 27.8 Cum folosești caracterele wide și `wchar_t` {#278-using-wide-characters-and-wchar_t}

E timpul pentru un tip nou: `wchar_t`. Ăsta e tipul principal de caracter wide.
Îți amintești că un `char` are doar un byte? Și că un byte s-ar putea să nu fie
destul ca să reprezinte toate caracterele? Ei bine, ăsta e destul.

Ca să folosești `wchar_t`, include `<wchar.h>`.

Câți bytes are? Ei bine, nu e foarte clar. Pot fi 16 biți. Pot fi 32 de biți.

Dar stai, zici tu – dacă are doar 16 biți, nu e destul de mare ca să țină toate
codurile Unicode, nu? Ai dreptate – nu e. Specificația nu cere asta. Trebuie
doar să poată reprezenta toate caracterele din locale-ul curent.

Asta poate face probleme cu Unicode pe platformele cu `wchar_t` pe 16 biți
(hm-hm – Windows). Dar asta depășește scopul acestui ghid.

Poți declara un string sau un caracter de tipul ăsta cu prefixul `L` și le poți
afișa cu specificatorul de format `%ls` („el es”). Sau poți afișa un singur
`wchar_t` cu `%lc`.

```c
wchar_t *s = L"Hello, world!";
wchar_t c = L'B';

printf("%ls %lc\n", s, c);
```

Acum – caracterele astea sunt stocate ca coduri Unicode sau nu? Depinde de
implementare. Dar poți testa dacă sunt cu macro-ul `__STDC_ISO_10646__`. Dacă e
definit, răspunsul e: „E Unicode!”

Mai în detaliu, valoarea din macro-ul ăsta e un întreg de forma `yyyymm`, care
îți spune pe ce standard Unicode te poți baza – cel care era în vigoare la data
aia.

Dar cum le folosești?

### 27.8.1 Conversii de la multibyte la `wchar_t` {#2781-multibyte-to-wchar_t-conversions}

Deci cum ajungem de la string-urile standard, orientate pe bytes, la
string-urile wide, orientate pe caractere, și înapoi?

Putem folosi câteva funcții de conversie a string-urilor ca să facem asta.

Mai întâi, câteva convenții de denumire pe care o să le vezi la funcțiile astea:

- `mb`: multibyte
- `wc`: caracter wide (wide character)
- `mbs`: string multibyte (multibyte string)
- `wcs`: string de caractere wide (wide character string)

Deci, dacă vrem să convertim un string multibyte într-un string de caractere
wide, putem apela `mbstowcs()`. Și invers: `wcstombs()`.

| Funcție de conversie | Descriere |
| --- | --- |
| `mbtowc()` | Convertește un caracter multibyte într-un caracter wide. |
| `wctomb()` | Convertește un caracter wide într-un caracter multibyte. |
| `mbstowcs()` | Convertește un string multibyte într-un string wide. |
| `wcstombs()` | Convertește un string wide într-un string multibyte. |

Hai să facem o demonstrație rapidă în care convertim un string multibyte într-un
string de caractere wide și comparăm lungimile celor două string-uri folosind
funcțiile lor.

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <wchar.h>
#include <string.h>
#include <locale.h>

int main(void)
{
    // Get out of the C locale to one that likely has the euro symbol
    setlocale(LC_ALL, "");

    // Original multibyte string with a euro symbol (Unicode point 20ac)
    char *mb_string = "The cost is \u20ac1.23";  // €1.23
    size_t mb_len = strlen(mb_string);

    // Wide character array that will hold the converted string
    wchar_t wc_string[128];  // Holds up to 128 wide characters

    // Convert the MB string to WC; this returns the number of wide chars
    size_t wc_len = mbstowcs(wc_string, mb_string, 128);

    // Print result--note the %ls for wide char strings
    printf("multibyte: \"%s\" (%zu bytes)\n", mb_string, mb_len);
    printf("wide char: \"%ls\" (%zu characters)\n", wc_string, wc_len);
}
```

Pe sistemul meu, asta afișează:

```text
multibyte: "The cost is €1.23" (19 bytes)
wide char: "The cost is €1.23" (17 characters)
```

(Pe sistemul tău numărul de bytes poate fi altul, în funcție de locale.)

Un lucru interesant de observat e că `mbstowcs()`, pe lângă faptul că
convertește string-ul multibyte în wide, returnează lungimea (în caractere) a
string-ului de caractere wide. Pe sistemele compatibile POSIX poți profita de un
mod special în care returnează *doar* lungimea în caractere a unui string
multibyte dat: dai pur și simplu `NULL` ca destinație și `0` ca număr maxim de
caractere de convertit (valoarea asta e ignorată).

(În codul de mai jos folosesc setul meu de caractere sursă extins – s-ar putea
să trebuiască să le înlocuiești cu secvențe escape `\u`.)

```c
setlocale(LC_ALL, "");

// The following string has 7 characters
size_t len_in_chars = mbstowcs(NULL, "§¶°±π€•", 0);

printf("%zu", len_in_chars);  // 7
```

Din nou, asta e o extensie POSIX neportabilă.

Și, desigur, dacă vrei să convertești în sens invers, e `wcstombs()`.

## 27.9 Funcționalitatea pentru caractere wide {#279-wide-character-functionality}

Odată ajunși pe tărâmul caracterelor wide, avem la dispoziție tot felul de
funcționalități. O să rezum doar o mulțime de funcții aici, dar, practic, ce
avem aici sunt versiunile pentru caractere wide ale funcțiilor pentru
string-uri multibyte cu care suntem obișnuiți. (De exemplu, știm `strlen()`
pentru string-uri multibyte; există un `wcslen()` pentru string-uri de caractere
wide.)

### 27.9.1 `wint_t` {#2791-wint_t}

Multe dintre funcțiile astea folosesc un `wint_t` ca să țină caractere
individuale, fie că le primesc, fie că le returnează.

E înrudit prin natura lui cu `wchar_t`. Un `wint_t` e un întreg care poate
reprezenta toate valorile din setul de caractere extins și, în plus, un caracter
special de sfârșit de fișier, `WEOF`.

E folosit de o serie de funcții pentru caractere wide care lucrează cu câte un
singur caracter.

### 27.9.2 Orientarea stream-urilor I/O {#2792-io-stream-orientation}

Pe scurt (tl;dr), nu amesteca funcțiile orientate pe bytes (precum `fprintf()`)
cu funcțiile orientate pe wide (precum `fwprintf()`). Hotărăște dacă un stream va
fi orientat pe bytes sau pe wide și ține-te de tipul ăla de funcții I/O.

Mai în detaliu: stream-urile pot fi orientate fie pe bytes, fie pe wide. Când un
stream e creat, nu are nicio orientare, dar prima citire sau scriere îi va
stabili orientarea.

Dacă folosești mai întâi o operație wide (precum `fwprintf()`), ea va orienta
stream-ul pe wide.

Dacă folosești mai întâi o operație pe bytes (precum `fprintf()`), ea va orienta
stream-ul pe bytes.

Poți seta manual un stream neorientat într-un fel sau în altul cu un apel la
`fwide()`. Poți folosi aceeași funcție ca să afli orientarea unui stream.

Dacă trebuie să schimbi orientarea din mers, o poți face cu `freopen()`.

### 27.9.3 Funcții I/O {#2793-io-functions}

De obicei incluzi `<stdio.h>` și `<wchar.h>` pentru astea.

| Funcție I/O | Descriere |
| --- | --- |
| `wprintf()` | Ieșire formatată la consolă. |
| `wscanf()` | Intrare formatată de la consolă. |
| `getwchar()` | Intrare de la consolă, caracter cu caracter. |
| `putwchar()` | Ieșire la consolă, caracter cu caracter. |
| `fwprintf()` | Ieșire formatată în fișier. |
| `fwscanf()` | Intrare formatată din fișier. |
| `fgetwc()` | Intrare din fișier, caracter cu caracter. |
| `fputwc()` | Ieșire în fișier, caracter cu caracter. |
| `fgetws()` | Intrare din fișier, pe string-uri. |
| `fputws()` | Ieșire în fișier, pe string-uri. |
| `swprintf()` | Ieșire formatată într-un string. |
| `swscanf()` | Intrare formatată dintr-un string. |
| `vfwprintf()` | Ieșire formatată variadică în fișier. |
| `vfwscanf()` | Intrare formatată variadică din fișier. |
| `vswprintf()` | Ieșire formatată variadică într-un string. |
| `vswscanf()` | Intrare formatată variadică dintr-un string. |
| `vwprintf()` | Ieșire formatată variadică la consolă. |
| `vwscanf()` | Intrare formatată variadică de la consolă. |
| `ungetwc()` | Pune înapoi un caracter wide într-un stream de ieșire. |
| `fwide()` | Află sau setează orientarea multibyte/wide a unui stream. |

### 27.9.4 Funcții de conversie a tipurilor {#2794-type-conversion-functions}

De obicei incluzi `<wchar.h>` pentru astea.

| Funcție de conversie | Descriere |
| --- | --- |
| `wcstod()` | Convertește un string în `double`. |
| `wcstof()` | Convertește un string în `float`. |
| `wcstold()` | Convertește un string în `long double`. |
| `wcstol()` | Convertește un string în `long`. |
| `wcstoll()` | Convertește un string în `long long`. |
| `wcstoul()` | Convertește un string în `unsigned long`. |
| `wcstoull()` | Convertește un string în `unsigned long long`. |

### 27.9.5 Funcții de copiere a string-urilor și a memoriei {#2795-string-and-memory-copying-functions}

De obicei incluzi `<wchar.h>` pentru astea.

| Funcție de copiere | Descriere |
| --- | --- |
| `wcscpy()` | Copiază un string. |
| `wcsncpy()` | Copiază un string, cu lungime limitată. |
| `wmemcpy()` | Copiază memorie. |
| `wmemmove()` | Copiază memorie care se poate suprapune. |
| `wcscat()` | Concatenează string-uri. |
| `wcsncat()` | Concatenează string-uri, cu lungime limitată. |

### 27.9.6 Funcții de comparare a string-urilor și a memoriei {#2796-string-and-memory-comparing-functions}

De obicei incluzi `<wchar.h>` pentru astea.

| Funcție de comparare | Descriere |
| --- | --- |
| `wcscmp()` | Compară string-uri lexicografic. |
| `wcsncmp()` | Compară string-uri lexicografic, cu lungime limitată. |
| `wcscoll()` | Compară string-uri în ordinea de dicționar a locale-ului. |
| `wmemcmp()` | Compară memorie lexicografic. |
| `wcsxfrm()` | Transformă string-urile în versiuni pentru care `wcscmp()` se comportă ca `wcscoll()`[^9]. |

### 27.9.7 Funcții de căutare în string-uri {#2797-string-searching-functions}

De obicei incluzi `<wchar.h>` pentru astea.

| Funcție de căutare | Descriere |
| --- | --- |
| `wcschr()` | Găsește un caracter într-un string. |
| `wcsrchr()` | Găsește un caracter într-un string, începând din spate. |
| `wmemchr()` | Găsește un caracter în memorie. |
| `wcsstr()` | Găsește un substring într-un string. |
| `wcspbrk()` | Găsește oricare dintr-un set de caractere într-un string. |
| `wcsspn()` | Află lungimea substring-ului format din oricare dintr-un set de caractere. |
| `wcscspn()` | Află lungimea substring-ului de dinaintea oricăruia dintr-un set de caractere. |
| `wcstok()` | Găsește token-uri într-un string. |

### 27.9.8 Funcții de lungime/diverse {#2798-lengthmiscellaneous-functions}

De obicei incluzi `<wchar.h>` pentru astea.

| Funcție de lungime/diverse | Descriere |
| --- | --- |
| `wcslen()` | Returnează lungimea string-ului. |
| `wmemset()` | Setează caractere în memorie. |
| `wcsftime()` | Ieșire formatată pentru dată și oră. |

### 27.9.9 Funcții de clasificare a caracterelor {#2799-character-classification-functions}

Include `<wctype.h>` pentru astea.

| Funcție de lungime/diverse | Descriere |
| --- | --- |
| `iswalnum()` | Adevărat dacă e un caracter alfanumeric. |
| `iswalpha()` | Adevărat dacă e o literă. |
| `iswblank()` | Adevărat dacă e un caracter gol (cam ca un spațiu, dar nu newline). |
| `iswcntrl()` | Adevărat dacă e un caracter de control. |
| `iswdigit()` | Adevărat dacă e o cifră. |
| `iswgraph()` | Adevărat dacă e un caracter afișabil (fără spațiu). |
| `iswlower()` | Adevărat dacă e o literă mică. |
| `iswprint()` | Adevărat dacă e un caracter afișabil (inclusiv spațiul). |
| `iswpunct()` | Adevărat dacă e un semn de punctuație. |
| `iswspace()` | Adevărat dacă e un spațiu alb. |
| `iswupper()` | Adevărat dacă e o literă mare. |
| `iswxdigit()` | Adevărat dacă e o cifră hex. |
| `towlower()` | Convertește caracterul în literă mică. |
| `towupper()` | Convertește caracterul în literă mare. |

## 27.10 Starea de parsare, funcții repornibile {#2710-parse-state-restartable-functions}

O să intrăm un pic în măruntaiele conversiei multibyte, dar e un lucru bun de
înțeles, conceptual.

Imaginează-ți cum programul tău ia o secvență de caractere multibyte și le
transformă în caractere wide, sau invers. S-ar putea ca, la un moment dat, să fie
la jumătatea parsării unui caracter, sau s-ar putea să trebuiască să aștepte mai
mulți bytes înainte să stabilească valoarea finală.

Starea asta de parsare e stocată într-o variabilă opacă de tipul `mbstate_t` și e
folosită de fiecare dată când se face o conversie. Așa țin evidența funcțiile de
conversie unde au rămas în mijlocul lucrului.

Iar dacă treci la o altă secvență de caractere din mers sau încerci să sari la
alt loc din secvența de intrare, s-ar putea să se încurce din cauza asta.

Acum poate vrei să mă prinzi cu asta: tocmai am făcut niște conversii, mai sus,
și n-am pomenit nicăieri de vreun `mbstate_t`.

Asta pentru că funcțiile de conversie precum `mbstowcs()`, `wctomb()` etc. au
fiecare propria variabilă `mbstate_t` pe care o folosesc. Dar e doar una pe
funcție, așa că, dacă scrii cod cu mai multe thread-uri, nu e sigur să le
folosești.

Din fericire, C definește versiuni *repornibile* (restartable) ale acestor
funcții, la care îți poți da propriul `mbstate_t`, câte unul pe thread, dacă ai
nevoie. Dacă faci chestii cu mai multe thread-uri, folosește-le pe astea!

O notă rapidă despre inițializarea unei variabile `mbstate_t`: fă-i pur și simplu
`memset()` la zero. Nu există nicio funcție predefinită care s-o forțeze să fie
inițializată.

```c
mbstate_t mbs;

// Set the state to the initial state
memset(&mbs, 0, sizeof mbs);
```

Iată o listă cu funcțiile de conversie repornibile – observă convenția de
denumire, care pune un „`r`” după tipul „de la”:

- `mbrtowc()` – multibyte în caracter wide
- `wcrtomb()` – caracter wide în multibyte
- `mbsrtowcs()` – string multibyte în string de caractere wide
- `wcsrtombs()` – string de caractere wide în string multibyte

Sunt foarte asemănătoare cu perechile lor nerepornibile, doar că îți cer să dai
un pointer către propria ta variabilă `mbstate_t`. Și, în plus, modifică
pointerul către string-ul sursă (ca să te ajute dacă se găsesc bytes invalizi),
așa că ar putea fi util să păstrezi o copie a celui original.

Iată exemplul de mai devreme din capitol, refăcut ca să dăm propriul nostru
`mbstate_t`.

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <stddef.h>
#include <wchar.h>
#include <string.h>
#include <locale.h>

int main(void)
{
    // Get out of the C locale to one that likely has the euro symbol
    setlocale(LC_ALL, "");

    // Original multibyte string with a euro symbol (Unicode point 20ac)
    char *mb_string = "The cost is \u20ac1.23";  // €1.23
    size_t mb_len = strlen(mb_string);

    // Wide character array that will hold the converted string
    wchar_t wc_string[128];  // Holds up to 128 wide characters

    // Set up the conversion state
    mbstate_t mbs;
    memset(&mbs, 0, sizeof mbs);  // Initial state

    // mbsrtowcs() modifies the input pointer to point at the first
    // invalid character, or NULL if successful. Let's make a copy of
    // the pointer for mbsrtowcs() to mess with so our original is
    // unchanged.
    //
    // This example will probably be successful, but we check farther
    // down to see.
    const char *invalid = mb_string;

    // Convert the MB string to WC; this returns the number of wide chars
    size_t wc_len = mbsrtowcs(wc_string, &invalid, 128, &mbs);

    if (invalid == NULL) {
        printf("No invalid characters found\n");

        // Print result--note the %ls for wide char strings
        printf("multibyte: \"%s\" (%zu bytes)\n", mb_string, mb_len);
        printf("wide char: \"%ls\" (%zu characters)\n", wc_string, wc_len);
    } else {
        ptrdiff_t offset = invalid - mb_string;
        printf("Invalid character at offset %td\n", offset);
    }
}
```

La funcțiile de conversie care își gestionează singure starea, poți readuce
starea lor internă la cea inițială dând `NULL` pentru argumentele lor `char*`, de
exemplu:

```c
mbstowcs(NULL, NULL, 0);   // Reset the parse state for mbstowcs()
mbstowcs(dest, src, 100);  // Parse some stuff
```

La I/O, fiecare stream wide își gestionează propriul `mbstate_t` și îl folosește
pe parcurs pentru conversiile de intrare și ieșire.

Iar unele dintre funcțiile I/O orientate pe bytes, precum `printf()` și
`scanf()`, își păstrează propria stare internă cât timp își fac treaba.

În sfârșit, funcțiile astea de conversie repornibile chiar au propria stare
internă dacă dai `NULL` pentru parametrul `mbstate_t`. Asta le face să se
comporte mai mult ca perechile lor nerepornibile.

## 27.11 Codificările Unicode și C {#2711-unicode-encodings-and-c}

În secțiunea asta o să vedem ce poate (și ce nu poate) face C când vine vorba de
trei codificări Unicode anume: UTF-8, UTF-16 și UTF-32.

### 27.11.1 UTF-8 {#27111-utf-8}

Ca să-ți reîmprospătezi memoria înainte de secțiunea asta, citește [nota rapidă
despre UTF-8, de mai
sus](#276-a-quick-note-on-utf-8-before-we-swerve-into-the-weeds).

În afară de asta, ce capabilități UTF-8 are C?

Ei bine, nu prea multe, din păcate.

Îi poți spune lui C că vrei anume ca un literal string să fie codificat în
UTF-8, iar el o să facă asta pentru tine. Poți pune prefixul `u8` în fața unui
string:

```c
char *s = u8"Hello, world!";

printf("%s\n", s);   // Hello, world!--if you can output UTF-8
```

Acum, poți pune caractere Unicode acolo?

```c
char *s = u8"€123";
```

Sigur! Dacă setul de caractere sursă extins le suportă. (gcc le suportă.)

Și dacă nu le suportă? Poți specifica un cod Unicode cu prietenii tăi de nădejde
`\u` și `\U`, [cum am spus mai sus](#275-unicode-in-c).

Dar cam asta e tot. Nu există niciun mod portabil în biblioteca standard de a lua
o intrare oarecare și a o transforma în UTF-8, decât dacă locale-ul tău e UTF-8.
Sau de a parsa UTF-8, decât dacă locale-ul tău e UTF-8.

Așa că, dacă vrei să faci asta, fie ești într-un locale UTF-8 și:

```c
setlocale(LC_ALL, "");
```

fie afli numele unui locale UTF-8 pe mașina ta locală și îl setezi explicit,
așa:

```c
setlocale(LC_ALL, "en_US.UTF-8");  // Non-portable name
```

Sau folosește o [bibliotecă terță](#27114-third-party-libraries).

### 27.11.2 UTF-16, UTF-32, `char16_t` și `char32_t` {#27112-utf-16-utf-32-char16_t-and-char32_t}

`char16_t` și `char32_t` sunt alte două tipuri care pot fi de caractere wide, cu
mărimi de 16 biți și, respectiv, 32 de biți. Nu neapărat wide, pentru că, dacă nu
pot reprezenta fiecare caracter din locale-ul curent, își pierd natura de
caracter wide. Dar specificația le numește tipuri de „caracter wide” peste tot,
așa că asta e.

Sunt aici ca să facă lucrurile un pic mai prietenoase cu Unicode, posibil.

Ca să le folosești, include `<uchar.h>`. (Ăla e „u”, nu „w”.)

Fișierul header ăsta nu există pe OS X – păcat. Dacă vrei doar tipurile, poți
face așa:

```c
#include <stdint.h>

typedef int_least16_t char16_t;
typedef int_least32_t char32_t;
```

Dar, dacă vrei și funcțiile, asta e treaba ta.

Presupunând că poți încă merge mai departe, poți declara un string sau un
caracter de tipurile astea cu prefixele `u` și `U`:

```c
char16_t *s = u"Hello, world!";
char16_t c = u'B';

char32_t *t = U"Hello, world!";
char32_t d = U'B';
```

Acum – valorile din ele sunt stocate în UTF-16 sau în UTF-32? Depinde de
implementare.

Dar poți testa ca să vezi dacă sunt. Dacă macro-urile `__STDC_UTF_16__` sau
`__STDC_UTF_32__` sunt definite (la `1`), înseamnă că tipurile țin UTF-16 sau,
respectiv, UTF-32.

Dacă ești curios, și știu că ești, valorile, dacă sunt UTF-16 sau UTF-32, sunt
stocate în endianness-ul nativ. Adică ar trebui să le poți compara direct cu
valorile codurilor Unicode:

```c
char16_t pi = u"\u03C0";  // pi symbol

#if __STDC_UTF_16__
pi == 0x3C0;  // Always true
#else
pi == 0x3C0;  // Probably not true
#endif
```

### 27.11.3 Conversii multibyte {#27113-multibyte-conversions}

Poți converti din codificarea ta multibyte în `char16_t` sau `char32_t` cu o
serie de funcții ajutătoare.

(Cum am spus, totuși, s-ar putea ca rezultatul să nu fie UTF-16 sau UTF-32 dacă
macro-ul corespunzător nu e setat la `1`.)

Toate funcțiile astea sunt repornibile (adică îți dai propriul `mbstate_t`) și
toate lucrează caracter cu caracter[^10].

| Funcție de conversie | Descriere |
| --- | --- |
| `mbrtoc16()` | Convertește un caracter multibyte într-un caracter `char16_t`. |
| `mbrtoc32()` | Convertește un caracter multibyte într-un caracter `char32_t`. |
| `c16rtomb()` | Convertește un caracter `char16_t` într-un caracter multibyte. |
| `c32rtomb()` | Convertește un caracter `char32_t` într-un caracter multibyte. |

### 27.11.4 Biblioteci terțe {#27114-third-party-libraries}

Pentru conversii serioase între diverse codificări anume, există câteva
biblioteci mature care merită încercate. Reține că eu n-am folosit niciuna
dintre ele.

- [iconv](https://en.wikipedia.org/wiki/Iconv)[^11] – Internationalization Conversion, un API
  standard POSIX des întâlnit, disponibil pe platformele majore.
- [ICU](http://site.icu-project.org/)[^12] – International Components for
  Unicode. Cel puțin un blogger a zis că e ușor de folosit.

Dacă mai știi biblioteci demne de menționat, spune-mi.

[^1]: De exemplu, am putea stoca codul într-un întreg big-endian pe
    32 de biți. Simplu! Tocmai am inventat o codificare! De fapt, nu; asta e
    codificarea UTF-32BE. Ei, asta e – înapoi la treabă!

[^2]: Cam așa. Tehnic, are lățime variabilă – există un mod de a
    reprezenta coduri mai mari de $2^{16}$ punând două caractere UTF-16
    unul lângă altul.

[^3]: Există un caracter special numit *Byte Order Mark* (BOM, marcajul
    ordinii bytes-ilor), codul 0xFEFF, care poate preceda opțional stream-ul de
    date și indică endianness-ul. Totuși, nu e obligatoriu.

[^4]: Din nou, asta e adevărat în UTF-16 doar pentru caracterele care încap
    în doi bytes.

[^5]: <https://en.wikipedia.org/wiki/UTF-8>

[^6]: <https://www.youtube.com/watch?v=MijmeoH9LT4>

[^7]: Probabil că compilatorul face tot ce poate ca să traducă
    codul în codificarea de ieșire, oricare ar fi ea, dar nu găsesc nicio
    garanție în specificație.

[^8]: Cu un specificator de format
    precum `"%.12s"`, de exemplu.

[^9]: `wcscoll()` e același lucru cu `wcsxfrm()` urmat de `wcscmp()`.

[^10]: Cam așa – lucrurile devin ciudate cu codificările UTF-16 de
    mai mulți `char16_t`.

[^11]: <https://en.wikipedia.org/wiki/Iconv>

[^12]: <http://site.icu-project.org/>
