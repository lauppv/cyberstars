# 38 Funcționalități pentru dată și oră {#38-date-and-time-functionality}

> „Timpul e o iluzie. Ora prânzului, cu atât mai mult.”  
> —Ford Prefect, The Hitchhikers Guide to the Galaxy

Nu e prea complicat, dar la început poate fi puțin intimidant, atât din
cauza tipurilor diferite care există, cât și a felului în care putem face
conversii între ele.

Mai adaugă și GMT (UTC) și ora locală și avem toată *Distracția Obișnuită*™
pe care o ai mereu cu orele și datele.

Și, bineînțeles, nu uita niciodată regula de aur a datelor și orelor: *Nu
încerca niciodată să-ți scrii propriile funcționalități pentru dată și oră.
Folosește doar ce îți dă biblioteca.*

Timpul e prea complicat ca să-l poată gestiona corect niște programatori
simpli muritori. Serios, le datorăm cu toții câte o bere tuturor
celor care au lucrat la vreo bibliotecă de dată și oră, așa că pune-o în
buget.

## 38.1 Terminologie și informații pe scurt {#381-quick-terminology-and-information}

Doar câțiva termeni rapizi, în caz că nu-i știi deja.

- **UTC**: Timpul Universal Coordonat (Coordinated Universal Time) e un
  timp absolut, acceptat universal[^1]. Toată lumea de pe planetă consideră
  că acum e aceeași oră în UTC… chiar dacă au ore locale diferite.

- **GMT**: Greenwich Mean Time (ora medie Greenwich), practic același lucru
  cu UTC[^2]. Probabil vrei să spui UTC, sau „timp universal”. Dacă vorbești
  anume despre fusul orar GMT, spune GMT. Ca să fie mai confuz, multe dintre
  funcțiile UTC din C sunt mai vechi decât UTC și încă se referă la
  Greenwich Mean Time. Când vezi asta, să știi că C se referă la UTC.

- **Ora locală**: cât e ceasul acolo unde se află calculatorul care rulează
  programul. Asta e descrisă ca un decalaj față de UTC. Deși în lume sunt
  multe fusuri orare, majoritatea calculatoarelor lucrează fie în ora
  locală, fie în UTC.

Ca regulă generală, dacă descrii un eveniment care se întâmplă o singură
dată, cum ar fi o intrare într-un log, lansarea unei rachete sau momentul în
care ți-au intrat în sfârșit pointerii în cap, folosește UTC.

Pe de altă parte, dacă e ceva care se întâmplă la aceeași oră *în fiecare
fus orar*, cum ar fi Revelionul sau ora cinei, folosește ora locală.

Cum multe limbaje se pricep doar la conversia între UTC și ora locală, îți
poți face multe necazuri dacă alegi să-ți stochezi datele în forma greșită.
(Întreabă-mă de unde știu.)

## 38.2 Tipuri de date calendaristice {#382-date-types}

Există două[^3] tipuri principale în C când vine vorba de date
calendaristice: `time_t` și `struct tm`.

Specificația nu spune de fapt mare lucru despre ele:

- `time_t`: un tip real capabil să țină un moment de timp. Deci, după
  specificație, ar putea fi un tip cu virgulă mobilă sau un tip întreg. În
  POSIX (sistemele de tip Unix), e un întreg. Ține *timpul calendaristic*
  (calendar time), la care te poți gândi ca la ora UTC.

- `struct tm`: ține componentele unui timp calendaristic. E un *timp
  descompus* (broken-down time), adică componentele timpului, cum ar fi ora,
  minutul, secunda, ziua, luna, anul etc.

Pe multe sisteme, `time_t` reprezintă numărul de secunde de la
[*Epoch*](https://en.wikipedia.org/wiki/Unix_time)[^4]. Epoch e, într-un fel, începutul timpului din
perspectiva calculatorului, care de obicei e 1 ianuarie 1970 UTC. `time_t`
poate avea valori negative, ca să reprezinte momente dinainte de Epoch.
Windows se comportă la fel ca Unix, din câte îmi dau seama.

Și ce e într-un `struct tm`? Câmpurile următoare:

```c
struct tm {
    int tm_sec;    // seconds after the minute -- [0, 60]
    int tm_min;    // minutes after the hour -- [0, 59]
    int tm_hour;   // hours since midnight -- [0, 23]
    int tm_mday;   // day of the month -- [1, 31]
    int tm_mon;    // months since January -- [0, 11]
    int tm_year;   // years since 1900
    int tm_wday;   // days since Sunday -- [0, 6]
    int tm_yday;   // days since January 1 -- [0, 365]
    int tm_isdst;  // Daylight Saving Time flag
};
```

Reține că totul începe de la zero, în afară de ziua lunii.

E important să știi că poți pune în tipurile astea orice valori vrei. Există
funcții care te ajută să afli ora *de acum*, dar tipurile țin *un* moment de
timp, nu *momentul* de acum.

Așa că întrebarea devine: „Cum inițializezi date de tipurile astea și cum
faci conversii între ele?”

## 38.3 Inițializarea și conversia între tipuri {#383-initialization-and-conversion-between-types}

Mai întâi, poți afla ora curentă și s-o stochezi într-un `time_t` cu
funcția `time()`.

```c
time_t now;  // Variable to hold the time now

now = time(NULL);  // You can get it like this...

time(&now);        // ...or this. Same as the previous line.
```

Grozav! Ai o variabilă care îți dă ora de acum.

Amuzant e că există un singur mod portabil de a afișa ce e într-un `time_t`,
și anume funcția `ctime()`, rar folosită, care afișează valoarea în ora
locală:

```c
now = time(NULL);
printf("%s", ctime(&now));
```

Asta returnează un string cu o formă foarte precisă, care include un
caracter de linie nouă la sfârșit:

```text
Sun Feb 28 18:47:25 2021
```

Deci e cam rigid. Dacă vrei mai mult control, ar trebui să convertești
`time_t`-ul ăla într-un `struct tm`.

### 38.3.1 Cum convertești `time_t` în `struct tm` {#3831-converting-time_t-to-struct-tm}

Există două moduri uimitoare de a face conversia asta:

- `localtime()`: funcția asta convertește un `time_t` într-un `struct tm`
  în ora locală.
- `gmtime()`: funcția asta convertește un `time_t` într-un `struct tm` în
  UTC. (Vezi cum s-a strecurat bătrânul GMT de odinioară în numele
  funcției?)

Hai să vedem cât e ceasul acum, afișând un `struct tm` cu funcția
`asctime()`:

```c
printf("Local: %s", asctime(localtime(&now)));
printf("  UTC: %s", asctime(gmtime(&now)));
```

Ieșirea (sunt în fusul orar Pacific Standard Time):

```text
Local: Sun Feb 28 20:15:27 2021
  UTC: Mon Mar  1 04:15:27 2021
```

Odată ce ai `time_t`-ul într-un `struct tm`, ți se deschid tot felul de
uși. Poți afișa ora într-o mulțime de feluri, poți afla în ce zi a
săptămânii cade o dată și așa mai departe. Sau îl poți converti înapoi
într-un `time_t`.

Mai multe despre asta în curând!

### 38.3.2 Cum convertești `struct tm` în `time_t` {#3832-converting-struct-tm-to-time_t}

Dacă vrei să mergi invers, poți folosi `mktime()` ca să obții informația
asta.

`mktime()` setează în locul tău valorile lui `tm_wday` și `tm_yday`, așa că
nu te obosi să le completezi, pentru că oricum vor fi suprascrise.

De asemenea, poți seta `tm_isdst` la `-1`, ca să decidă ea în locul tău. Sau
îl poți seta manual la adevărat sau fals.

```c
// Don't be tempted to put leading zeros on these numbers (unless you
// mean for them to be in octal)!

struct tm some_time = {
    .tm_year=82,   // years since 1900
    .tm_mon=3,     // months since January -- [0, 11]
    .tm_mday=12,   // day of the month -- [1, 31]
    .tm_hour=12,   // hours since midnight -- [0, 23]
    .tm_min=0,     // minutes after the hour -- [0, 59]
    .tm_sec=4,     // seconds after the minute -- [0, 60]
    .tm_isdst=-1,  // Daylight Saving Time flag
};

time_t some_time_epoch;

some_time_epoch = mktime(&some_time);

printf("%s", ctime(&some_time_epoch));
printf("Is DST: %d\n", some_time.tm_isdst);
```

Ieșirea:

```text
Mon Apr 12 12:00:04 1982
Is DST: 0
```

Când încarci manual un `struct tm` așa, ar trebui să fie în ora locală.
`mktime()` va converti ora locală respectivă într-un timp calendaristic
`time_t`.

Ciudat e însă că standardul nu ne dă niciun mod de a încărca un `struct tm`
cu o oră UTC și de a o converti într-un `time_t`. Dacă vrei să faci asta pe
sistemele de tip Unix, încearcă `timegm()`, care nu e standard. Pe Windows,
`_mkgmtime()`.

## 38.4 Afișarea formatată a datei {#384-formatted-date-output}

Am văzut deja câteva moduri de a afișa pe ecran data formatată. Cu `time_t`
putem folosi `ctime()`, iar cu `struct tm` putem folosi `asctime()`.

```c
time_t now = time(NULL);
struct tm *local = localtime(&now);
struct tm *utc = gmtime(&now);

printf("Local time: %s", ctime(&now));     // Local time with time_t
printf("Local time: %s", asctime(local));  // Local time with struct tm
printf("UTC       : %s", asctime(utc));    // UTC with a struct tm
```

Dar dacă ți-aș spune, dragă cititorule, că există un mod de a avea mult mai
mult control asupra felului în care e afișată data?

Sigur, am putea pescui câmpurile unul câte unul din `struct tm`, dar există
o funcție grozavă, `strftime()`, care face o bună parte din munca grea în
locul tău. E ca `printf()`, doar că pentru date!

Hai să vedem niște exemple. În fiecare dintre ele îi dăm un buffer
destinație, un număr maxim de caractere de scris și apoi un string de format
(în stilul lui `printf()` – dar nu la fel) care îi spune lui `strftime()` ce
componente ale unui `struct tm` să afișeze și cum.

Poți adăuga în string-ul de format și alte caractere constante care să apară
în ieșire, exact ca la `printf()`.

În cazul ăsta, luăm un `struct tm` de la `localtime()`, dar merge orice
sursă.

```c numbers
#include <stdio.h>
#include <time.h>

int main(void)
{
    char s[128];
    time_t now = time(NULL);

    // %c: print date as per current locale
    strftime(s, sizeof s, "%c", localtime(&now));
    puts(s);   // Sun Feb 28 22:29:00 2021

    // %A: full weekday name
    // %B: full month name
    // %d: day of the month
    strftime(s, sizeof s, "%A, %B %d", localtime(&now));
    puts(s);   // Sunday, February 28

    // %I: hour (12 hour clock)
    // %M: minute
    // %S: second
    // %p: AM or PM
    strftime(s, sizeof s, "It's %I:%M:%S %p", localtime(&now));
    puts(s);   // It's 10:29:00 PM

    // %F: ISO 8601 yyyy-mm-dd
    // %T: ISO 8601 hh:mm:ss
    // %z: ISO 8601 time zone offset
    strftime(s, sizeof s, "ISO 8601: %FT%T%z", localtime(&now));
    puts(s);   // ISO 8601: 2021-02-28T22:29:00-0800
}
```

Există o *tonă* de specificatori de format pentru afișarea datei la
`strftime()`, așa că nu uita să te uiți la ei în [pagina de referință
pentru `strftime()`](https://beej.us/guide/bgclr/html/split/time.html#man-strftime)[^5].

## 38.5 Rezoluție mai mare cu `timespec_get()` {#385-more-resolution-with-timespec_get}

Poți afla numărul de secunde și nanosecunde de la Epoch cu
`timespec_get()`.

Poate.

S-ar putea ca implementările să nu aibă rezoluție de nanosecunde (asta e o
miliardime de secundă), așa că cine știe câte zecimale semnificative vei
primi, dar încearcă și vezi.

`timespec_get()` primește două argumente. Unul e un pointer către un
`struct timespec` care să țină informația despre timp. Iar celălalt e
`base`, pe care specificația te lasă să-l setezi la `TIME_UTC`, ca să arăți
că te interesează secundele de la Epoch. (Alte implementări s-ar putea să-ți
dea mai multe opțiuni pentru `base`.)

Iar structura propriu-zisă are două câmpuri:

```c
struct timespec {
    time_t tv_sec;   // Seconds
    long   tv_nsec;  // Nanoseconds (billionths of a second)
};
```

Iată un exemplu în care aflăm ora și o afișăm atât ca valori întregi, cât și
ca valoare cu virgulă mobilă:

```c
struct timespec ts;

timespec_get(&ts, TIME_UTC);

printf("%ld s, %ld ns\n", ts.tv_sec, ts.tv_nsec);

double float_time = ts.tv_sec + ts.tv_nsec/1000000000.0;
printf("%f seconds since epoch\n", float_time);
```

Exemplu de ieșire:

```text
1614581530 s, 806325800 ns
1614581530.806326 seconds since epoch
```

`struct timespec` apare și într-o serie de funcții pentru thread-uri care
trebuie să poată specifica timpul cu rezoluția asta.

## 38.6 Diferențe între momente de timp {#386-differences-between-times}

O scurtă notă despre aflarea diferenței dintre două `time_t`-uri: cum
specificația nu impune felul în care tipul ăsta reprezintă timpul, s-ar
putea să nu poți pur și simplu scădea două `time_t`-uri și să obții ceva cu
sens[^6].

Din fericire, poți folosi `difftime()` ca să calculezi diferența în secunde
dintre două date.

În exemplul următor, avem două evenimente care au loc la o oarecare distanță
în timp unul de altul și folosim `difftime()` ca să calculăm diferența.

```c numbers
#include <stdio.h>
#include <time.h>

int main(void)
{
    struct tm time_a = {
        .tm_year=82,   // years since 1900
        .tm_mon=3,     // months since January -- [0, 11]
        .tm_mday=12,   // day of the month -- [1, 31]
        .tm_hour=4,    // hours since midnight -- [0, 23]
        .tm_min=00,    // minutes after the hour -- [0, 59]
        .tm_sec=04,    // seconds after the minute -- [0, 60]
        .tm_isdst=-1,  // Daylight Saving Time flag
    };

    struct tm time_b = {
        .tm_year=120,  // years since 1900
        .tm_mon=10,    // months since January -- [0, 11]
        .tm_mday=15,   // day of the month -- [1, 31]
        .tm_hour=16,   // hours since midnight -- [0, 23]
        .tm_min=27,    // minutes after the hour -- [0, 59]
        .tm_sec=00,    // seconds after the minute -- [0, 60]
        .tm_isdst=-1,  // Daylight Saving Time flag
    };

    time_t cal_a = mktime(&time_a);
    time_t cal_b = mktime(&time_b);

    double diff = difftime(cal_b, cal_a);

    double years = diff / 60 / 60 / 24 / 365.2425;  // close enough

    printf("%f seconds (%f years) between events\n", diff, years);
}
```

Ieșirea:

```text
1217996816.000000 seconds (38.596783 years) between events
```

Și asta e tot! Nu uita să folosești `difftime()` ca să afli diferența de
timp. Chiar dacă pe un sistem POSIX poți pur și simplu să scazi, ai putea la
fel de bine să rămâi portabil.

[^1]: Pe Pământ, cel puțin. Cine știe ce sisteme nebunești folosesc ăia de
    *acolo*…

[^2]: OK, nu mă omorî! GMT e tehnic un fus orar, pe când UTC e un sistem
    global de timp. În plus, unele țări s-ar putea să ajusteze GMT pentru ora
    de vară, pe când UTC nu e ajustat niciodată pentru ora de vară.

[^3]: Ce-i drept, sunt mai multe de două.

[^4]: <https://en.wikipedia.org/wiki/Unix_time>

[^5]: <https://beej.us/guide/bgclr/html/split/time.html#man-strftime>

[^6]: Poți, pe POSIX, unde `time_t` e sigur un întreg. Din păcate, nu toată
    lumea e POSIX, așa că asta e.
