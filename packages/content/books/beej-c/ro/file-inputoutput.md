# 9 Intrare/ieșire cu fișiere {#9-file-inputoutput}

Am văzut deja câteva exemple de I/O (intrare/ieșire) cu `printf()`, ca să facem
I/O la consolă.

Dar în capitolul ăsta vom duce conceptele astea un pic mai departe.

## 9.1 Tipul de date `FILE*` {#91-the-file-data-type}

Când facem orice fel de I/O în C, o facem printr-o bucată de date pe care o
primești sub forma unui tip `FILE*`. Acest `FILE*` ține toate informațiile
necesare ca să comunici cu subsistemul de I/O: ce fișier ai deschis, unde te
afli în fișier și așa mai departe.

Specificația le numește *stream-uri* (fluxuri), adică un flux de date dintr-un
fișier sau din orice altă sursă. O să folosesc „fișiere” și „stream-uri” pe
rând, cu același sens, dar de fapt ar trebui să te gândești la un „fișier” ca la
un caz particular de „stream”. Există și alte moduri de a trimite date într-un
program, nu doar citind dintr-un fișier.

Vom vedea imediat cum ajungi de la un nume de fișier la un `FILE*` deschis
pentru el, dar mai întâi vreau să pomenesc trei stream-uri care sunt deja
deschise pentru tine și gata de folosit.

| Numele `FILE*` | Descriere |
| --- | --- |
| `stdin` | Intrarea standard, de obicei tastatura, implicit |
| `stdout` | Ieșirea standard, de obicei ecranul, implicit |
| `stderr` | Eroarea standard, tot ecranul, de obicei, implicit |

Se pare că de fapt le-am folosit deja pe astea, implicit. De exemplu, aceste
două apeluri sunt la fel:

```c
printf("Hello, world!\n");
fprintf(stdout, "Hello, world!\n");  // printf to a file
```

Dar mai multe despre asta mai târziu.

Vei observa și că atât `stdout`, cât și `stderr` merg pe ecran. Deși la început
pare fie o scăpare, fie o redundanță, de fapt nu e așa. Sistemele de operare
obișnuite îți permit să *redirecționezi* ieșirea oricăruia dintre ele în
fișiere diferite, și poate fi comod să poți separa mesajele de eroare de
ieșirea obișnuită, care nu e eroare.

De exemplu, într-un shell POSIX (cum ar fi sh, ksh, bash, zsh etc.) pe un sistem
de tip Unix, am putea rula un program și am putea trimite doar ieșirea care nu e
eroare (`stdout`) într-un fișier, iar toată ieșirea de eroare (`stderr`) în alt
fișier.

```shell
./foo > output.txt 2> errors.txt   # This command is Unix-specific
```

Din motivul ăsta, ar trebui să trimiți mesajele de eroare serioase la `stderr`,
nu la `stdout`.

Mai multe despre cum faci asta, mai târziu.

## 9.2 Cum citești fișiere text {#92-reading-text-files}

Stream-urile se împart în mare în două categorii: *text* și *binare*.

Stream-urile text au voie să facă transformări importante asupra datelor, mai
ales transformarea caracterelor de linie nouă în diferitele lor reprezentări[^1].
Fișierele text sunt, logic, un șir de *linii* separate prin caractere de linie
nouă. Ca să fie portabile, datele tale de intrare ar trebui să se termine
mereu cu o linie nouă.

Dar regula generală e că, dacă poți edita fișierul într-un editor de text
obișnuit, e un fișier text. Altfel, e binar. Mai multe despre fișierele binare,
mai târziu.

Așa că hai să ne apucăm de treabă – cum deschidem un fișier pentru citire și
cum scoatem date din el?

Hai să creăm un fișier numit `hello.txt` care conține doar asta:

```text
Hello, world!
```

Și hai să scriem un program care deschide fișierul, citește un caracter din el
și apoi închide fișierul când am terminat. Ăsta e planul de bătaie!

```c numbers
#include <stdio.h>

int main(void)
{
    FILE *fp;                      // Variable to represent open file

    fp = fopen("hello.txt", "r");  // Open file for reading

    int c = fgetc(fp);             // Read a single character
    printf("%c\n", c);             // Print char to stdout

    fclose(fp);                    // Close the file when done
}
```

Vezi că atunci când am deschis fișierul cu `fopen()`, ne-a returnat `FILE*`-ul
ca să-l putem folosi mai târziu.

(Îl las deoparte ca să fiu scurt, dar `fopen()` va returna `NULL` dacă ceva
merge prost, de exemplu fișierul nu e găsit, așa că chiar ar trebui să verifici
dacă a dat eroare!)

Observă și `"r"`-ul pe care l-am dat – înseamnă „deschide un stream text pentru
citire”. (Există diverse string-uri pe care le putem da lui `fopen()`, cu alte
sensuri, cum ar fi scrierea, adăugarea la sfârșit și așa mai departe.)

După aceea, am folosit funcția `fgetc()` ca să luăm un caracter din stream.
Poate te întrebi de ce am făcut `c` un `int` în loc de un `char` – ține minte
gândul ăsta!

În sfârșit, închidem stream-ul când am terminat cu el. Toate stream-urile sunt
închise automat când programul se termină, dar e frumos și ordonat să închizi
explicit tu orice fișier când ai terminat cu el.

`FILE*`-ul ține minte poziția noastră în fișier. Așa că apelurile următoare ale
lui `fgetc()` vor lua următorul caracter din fișier, apoi pe următorul, până la
sfârșit.

Dar sună cam chinuitor. Hai să vedem dacă putem face lucrurile mai ușoare.

## 9.3 Sfârșitul fișierului: `EOF` {#93-end-of-file-eof}

Există un caracter special definit ca macro: `EOF`. Asta returnează `fgetc()`
când s-a ajuns la sfârșitul fișierului și ai încercat să mai citești un
caracter.

Ce-ar fi să-ți împărtășesc acum acel Fapt Amuzant™? Se pare că `EOF` e motivul
pentru care `fgetc()` și funcțiile ca ea returnează un `int` în loc de un
`char`. `EOF` nu e un caracter propriu-zis, iar valoarea lui probabil e în afara
intervalului lui `char`. Cum `fgetc()` trebuie să poată returna orice byte
**și** `EOF`, are nevoie de un tip mai lat, care poate ține mai multe valori.
Așa că a rămas `int`. Dar dacă nu compari valoarea returnată cu `EOF`, poți ști
că, în adâncul ei, e un `char`.

Gata! Înapoi la realitate! Putem folosi asta ca să citim tot fișierul într-o
buclă.

```c numbers
#include <stdio.h>

int main(void)
{
    FILE *fp;
    int c;

    fp = fopen("hello.txt", "r");

    while ((c = fgetc(fp)) != EOF)
        printf("%c", c);

    fclose(fp);
}
```

(Dacă linia 10 ți se pare prea ciudată, descompune-o pornind de la parantezele
cele mai din interior. Primul lucru pe care îl facem e să atribuim rezultatul
lui `fgetc()` lui `c`, și *apoi* comparăm *asta* cu `EOF`. Doar am înghesuit
totul pe o singură linie. Poate arăta greu de citit, dar studiaz-o – e C
idiomatic.)

Și, rulând asta, vedem:

```text
Hello, world!
```

Dar tot lucrăm cu câte un caracter odată, iar multe fișiere text au mai mult sens
la nivel de linie. Hai să trecem la asta.

### 9.3.1 Cum citești câte o linie odată {#931-reading-a-line-at-a-time}

Deci cum putem lua o linie întreagă dintr-odată? `fgets()` ne sare în ajutor!
Ca argumente, primește un pointer către un buffer de `char` care să țină
bytes-ii, un număr maxim de bytes de citit și un `FILE*` din care să citească.
Returnează `NULL` la sfârșitul fișierului sau la eroare. `fgets()` e chiar atât
de drăguț încât termină string-ul cu NUL când a terminat[^2].

Hai să facem o buclă asemănătoare cu cea de dinainte, doar că acum să avem un
fișier cu mai multe linii și să-l citim câte o linie odată.

Iată un fișier `quote.txt`:

```text
A wise man can learn more from
a foolish question than a fool
can learn from a wise answer.
                  --Bruce Lee
```

Și iată niște cod care citește fișierul ăsta câte o linie odată și afișează un
număr de linie înaintea fiecăreia:

```c numbers
#include <stdio.h>

int main(void)
{
    FILE *fp;
    char s[1024];  // Big enough for any line this program will encounter
    int linecount = 0;

    fp = fopen("quote.txt", "r");

    while (fgets(s, sizeof s, fp) != NULL) 
        printf("%d: %s", ++linecount, s);

    fclose(fp);
}
```

Ceea ce dă rezultatul:

```text
1: A wise man can learn more from
2: a foolish question than a fool
3: can learn from a wise answer.
4:                   --Bruce Lee
```

## 9.4 Intrare formatată {#94-formatted-input}

Știi cum poți obține ieșire formatată cu `printf()` (și, deci, cu `fprintf()`,
cum vom vedea mai jos)?

Poți face același lucru cu `fscanf()`.

> Înainte să începem, trebuie să știi că folosirea funcțiilor de tip `scanf()`
> poate fi periculoasă cu date de intrare în care nu ai încredere. Dacă nu
> specifici lățimea câmpului la `%s`, poți depăși buffer-ul. Mai rău, o
> conversie numerică invalidă duce la comportament nedefinit. Ce e sigur de
> făcut cu datele de intrare în care nu ai încredere e să folosești `%s` cu o
> lățime de câmp și apoi să folosești funcții ca `strtol()` sau `strtod()` ca să
> faci conversiile.

Hai să avem un fișier cu o serie de înregistrări de date. În cazul ăsta, balene,
cu numele, lungimea în metri și greutatea în tone. `whales.txt`:

```text
blue 29.9 173
right 20.7 135
gray 14.9 41
humpback 16.0 30
```

Da, le-am putea citi cu `fgets()` și apoi să analizăm string-ul cu `sscanf()`
(și ar fi mai rezistent la fișiere corupte), dar în cazul ăsta hai să folosim
pur și simplu `fscanf()` și să le citim direct.

Funcția `fscanf()` sare peste spațiile albe de la început când citește și
returnează `EOF` la sfârșitul fișierului sau la eroare.

```c numbers
#include <stdio.h>

int main(void)
{
    FILE *fp;
    char name[512]; // Big enough for any name this program will encounter
    float length;
    int mass;

    fp = fopen("whales.txt", "r");

    while (fscanf(fp, "%s %f %d", name, &length, &mass) != EOF)
        printf("%s whale, %d tonnes, %.1f meters\n", name, mass, length);

    fclose(fp);
}
```

Ceea ce dă rezultatul:

```text
blue whale, 173 tonnes, 29.9 meters
right whale, 135 tonnes, 20.7 meters
gray whale, 41 tonnes, 14.9 meters
humpback whale, 30 tonnes, 16.0 meters
```

## 9.5 Cum scrii fișiere text {#95-writing-text-files}

Cam în același fel în care putem folosi `fgetc()`, `fgets()` și `fscanf()` ca să
citim stream-uri text, putem folosi `fputc()`, `fputs()` și `fprintf()` ca să
scriem stream-uri text.

Ca să facem asta, trebuie să deschidem fișierul cu `fopen()` în modul de scriere,
dând `"w"` ca al doilea argument. Deschiderea unui fișier existent în modul
`"w"` îl va trunchia imediat la 0 bytes, ca să fie suprascris complet.

Vom face un program simplu care scrie un fișier `output.txt`, folosind diverse
funcții de ieșire.

```c numbers
#include <stdio.h>

int main(void)
{
    FILE *fp;
    int x = 32;

    fp = fopen("output.txt", "w");

    fputc('B', fp);
    fputc('\n', fp);   // newline
    fprintf(fp, "x = %d\n", x);
    fputs("Hello, world!\n", fp);

    fclose(fp);
}
```

Și asta produce un fișier, `output.txt`, cu acest conținut:

```text
B
x = 32
Hello, world!
```

Fapt amuzant: cum `stdout` e un fișier, ai putea înlocui linia 8 cu:

```c
fp = stdout;
```

și programul ar fi scris la consolă în loc de un fișier. Încearcă!

## 9.6 I/O cu fișiere binare {#96-binary-file-io}

Până acum am vorbit doar despre fișiere text. Dar mai e cealaltă bestie pe care
am pomenit-o la început, numită fișiere *binare*, sau stream-uri binare.

Ele funcționează foarte asemănător cu fișierele text, doar că subsistemul de I/O
nu face nicio transformare asupra datelor, cum ar putea face cu un fișier text.
Cu fișierele binare primești un flux brut de bytes, și atât.

Marea diferență la deschiderea fișierului e că trebuie să adaugi un `"b"` la
mod. Adică, ca să citești un fișier binar, îl deschizi în modul `"rb"`. Ca să
scrii un fișier, îl deschizi în modul `"wb"`.

Pentru că sunt fluxuri de bytes, iar fluxurile de bytes pot conține caractere
NUL, iar caracterul NUL marchează sfârșitul string-ului în C, rar folosește
cineva funcțiile din familia `fprintf()` ca să lucreze cu fișiere binare.

În schimb, cele mai folosite funcții sunt `fread()` și `fwrite()`. Funcțiile
astea citesc și scriu un număr dat de bytes din și în stream.

Ca demonstrație, vom scrie câteva programe. Unul va scrie pe disc o secvență de
valori de bytes, toate odată. Iar al doilea program va citi câte un byte odată și
le va afișa[^3].

```c numbers
#include <stdio.h>

int main(void)
{
    FILE *fp;
    unsigned char bytes[6] = {5, 37, 0, 88, 255, 12};

    fp = fopen("output.bin", "wb");  // wb mode for "write binary"!

    // In the call to fwrite, the arguments are:
    //
    // * Pointer to data to write
    // * Size of each "piece" of data
    // * Count of each "piece" of data
    // * FILE*

    fwrite(bytes, sizeof(char), 6, fp);

    fclose(fp);
}
```

Cele două argumente din mijloc ale lui `fwrite()` sunt destul de ciudate. Dar, în
principiu, ce vrem să-i spunem funcției e: „Avem elemente care sunt *atât* de
mari și vrem să scriem *atâtea* dintre ele.” Asta e comod dacă ai o înregistrare
de lungime fixă și ai o grămadă de astfel de înregistrări într-un array. Îi poți
spune pur și simplu dimensiunea unei înregistrări și câte să scrie.

În exemplul de mai sus, îi spunem că fiecare înregistrare are dimensiunea unui
`char` și că avem 6 bucăți.

Rularea programului ne dă un fișier `output.bin`, dar dacă îl deschizi într-un
editor de text nu vezi nimic prietenos! Sunt date binare – nu text. Și încă date
binare aleatorii, pe care tocmai le-am inventat!

Dacă îl trec printr-un program de [hex dump](https://en.wikipedia.org/wiki/Hex_dump)[^4]
(afișare în hexazecimal), putem vedea conținutul ca bytes:

```text
05 25 00 58 ff 0c
```

> Multe sisteme Unix vin cu un program numit `hexdump` care face asta. Îl poți
> folosi așa, cu opțiunea `-C` („canonical”, adică canonic), ca să obții o
> ieșire frumoasă:
>
> ```text
> $ hexdump -C output.bin
> 00000000  05 25 00 58 ff 0c                              |.%.X..|
> ```
>
> `00000000` e poziția (offset-ul) din fișier la care începe această linie a
> ieșirii. `05 25 00 58 ff 0c` sunt valorile bytes-ilor (și linia ar fi mai
> lungă (până la 16 bytes pe linie) dacă ar fi mai mulți bytes în fișier). Iar
> în dreapta, între simbolurile pipe (`|`), e cea mai bună încercare a lui
> `hexdump` de a afișa caracterele care corespund acelor bytes. Afișează un
> punct dacă caracterul nu poate fi afișat. În cazul ăsta, cum afișăm doar date
> binare aleatorii, partea asta a ieșirii e doar gunoi. Dar dacă am fi scris în
> fișier un string ASCII, l-am vedea acolo.

Iar valorile alea în hexazecimal chiar se potrivesc cu valorile (în zecimal) pe
care le-am scris.

Dar acum hai să încercăm să le citim înapoi cu un alt program. Acesta va deschide
fișierul pentru citire binară (modul `"rb"`) și va citi bytes-ii unul câte unul,
într-o buclă.

`fread()` are o chestie faină: returnează numărul de bytes citiți, sau `0` la
EOF. Așa că putem face o buclă până vedem asta, afișând numerele pe măsură ce
înaintăm.

```c numbers
#include <stdio.h>

int main(void)
{
    FILE *fp;
    unsigned char c;

    fp = fopen("output.bin", "rb"); // rb for "read binary"!

    while (fread(&c, sizeof(char), 1, fp) > 0)
        printf("%d\n", c);

    fclose(fp);
}
```

Și, rulându-l, vedem numerele noastre originale!

```text
5
37
0
88
255
12
```

Uraaa!

### 9.6.1 Capcane cu `struct` și numere {#961-struct-and-number-caveats}

Cum am văzut în secțiunea despre `struct`-uri, compilatorul e liber să adauge
padding într-un `struct` cum crede de cuviință. Iar compilatoare diferite ar
putea face asta diferit. Iar același compilator pe arhitecturi diferite ar putea
face asta diferit. Iar același compilator pe aceleași arhitecturi ar putea face
asta diferit.

Unde vreau să ajung e asta: nu e portabil să scrii pur și simplu cu `fwrite()`
un `struct` întreg într-un fișier când nu știi unde va ajunge padding-ul.

Cum reparăm asta? Ține minte gândul ăsta – ne vom uita la câteva moduri de a
face asta după ce ne uităm la o altă problemă înrudită.

Numerele!

Se pare că nu toate arhitecturile reprezintă numerele în memorie la fel.

Hai să ne uităm la un simplu `fwrite()` al unui număr de 2 bytes. Îl vom scrie
în hexazecimal, ca fiecare byte să fie clar. Byte-ul cel mai semnificativ va
avea valoarea `0x12`, iar cel mai puțin semnificativ va avea valoarea `0x34`.

```c
unsigned short v = 0x1234;  // Two bytes, 0x12 and 0x34

fwrite(&v, sizeof v, 1, fp);
```

Ce ajunge în stream?

Ei bine, pare că ar trebui să fie `0x12` urmat de `0x34`, nu?

Dar dacă rulez asta pe calculatorul meu și fac un hex dump al rezultatului,
obțin:

```text
34 12
```

Sunt inversați! Ce se întâmplă?

Asta are legătură cu ceea ce se numește
[*endianness*](https://en.wikipedia.org/wiki/Endianess)[^5]-ul arhitecturii.
Unele scriu mai întâi bytes-ii cei mai semnificativi, iar altele mai întâi
bytes-ii cei mai puțin semnificativi.

Asta înseamnă că, dacă scrii un număr de mai mulți bytes direct din memorie, nu
poți face asta într-un mod portabil[^6].

O problemă asemănătoare există și cu virgula mobilă. Majoritatea sistemelor
folosesc același format pentru numerele în virgulă mobilă, dar unele nu. Nicio
garanție!

Deci… cum putem rezolva toate aceste probleme cu numere și `struct`-uri, ca să
ne scriem datele într-un mod portabil?

Pe scurt, trebuie să *serializezi* datele, un termen general care înseamnă să
iei toate datele și să le scrii într-un format pe care îl controlezi tu, care e
bine cunoscut și care poate fi programat să funcționeze la fel pe toate
platformele.

Cum probabil îți imaginezi, e o problemă rezolvată. Există pe acolo o grămadă de
biblioteci de serializare de care poți profita, cum ar fi
[*protocol buffers*](https://en.wikipedia.org/wiki/Protocol_buffers)[^7] de la
Google, gata de folosit. Se vor ocupa ele de toate detaliile murdare în locul
tău și vor permite chiar ca datele din programele tale C să comunice cu alte
limbaje care suportă aceleași metode de serializare.

Fă-ți ție și tuturor un serviciu! Serializează-ți datele binare când le scrii
într-un stream! Așa lucrurile vor rămâne frumoase și portabile, chiar dacă muți
fișiere de date de pe o arhitectură pe alta.

[^1]: Pe vremuri aveam trei caractere diferite de linie nouă folosite pe scară
    largă: Carriage Return (CR, folosit pe Mac-urile vechi), Linefeed (LF,
    folosit pe sistemele Unix) și Carriage Return/Linefeed (CRLF, folosit pe
    sistemele Windows). Din fericire, apariția lui OS X, care are la bază Unix,
    a redus numărul ăsta la două.

[^2]: Dacă buffer-ul nu e destul de mare ca să citească o linie întreagă, se va
    opri pur și simplu din citit la jumătatea liniei, iar următorul apel al lui
    `fgets()` va continua să citească restul liniei.

[^3]: În mod normal, al doilea program ar citi toți bytes-ii odată și *apoi* i-ar
    afișa într-o buclă. Ar fi mai eficient. Dar aici urmărim valoarea
    demonstrativă.

[^4]: <https://en.wikipedia.org/wiki/Hex_dump>

[^5]: <https://en.wikipedia.org/wiki/Endianess>

[^6]: Și de-asta am folosit, cu viclenie, bytes individuali în exemplele mele cu
    `fwrite()` și `fread()` de mai sus.

[^7]: <https://en.wikipedia.org/wiki/Protocol_buffers>
