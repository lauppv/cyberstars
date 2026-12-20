# 12 Fișiere mapate în memorie {#12-memory-mapped-files}

Vine o vreme când vrei să citești și să scrii din și în fișiere, astfel
încât informația să fie împărțită între procese. Gândește-te așa: două
procese deschid amândouă același fișier și amândouă citesc și scriu din
el, împărțind astfel informația. Problema e că uneori e o corvoadă să
faci toate acele `fseek()`-uri și alte chestii ca să te miști prin el.
N-ar fi mai ușor dacă ai putea pur și simplu să mapezi o bucată din
fișier în memorie și să primești un pointer la ea? Atunci ai putea
folosi pur și simplu aritmetica pointerilor ca să citești (și să setezi)
date din fișier.

Ei bine, exact asta e un fișier mapat în memorie. Partea mișto e că,
atunci când faci schimbări în memorie (schimbând lucrurile spre care
arată pointerii), *chiar se schimbă fișierul în sine*. Memoria devine
dintr-odată o fereastră spre fișier și îl poți schimba direct prin
fereastra asta.

Și e chiar foarte ușor de folosit. Câteva apeluri simple, amestecate cu
câteva reguli simple, și o să mapezi ca un nebun.

## 12.1 Primii pași {#121-getting-started}

Înainte să mapezi un fișier în memorie, trebuie să obții un file
descriptor pentru el cu apelul de sistem `open()`:

```c
int fd;

fd = open("mapdemofile", O_RDWR);
```

În exemplul ăsta, am deschis fișierul pentru citire și scriere. Îl poți
deschide în ce mod vrei, dar trebuie să se potrivească cu modul dat în
parametrul `prot` al apelului `mmap()`, de mai jos.

Ca să mapezi un fișier în memorie, folosești apelul de sistem `mmap()`,
care e definit așa:

```c
void *mmap(void *addr, size_t len, int prot,
           int flags, int fildes, off_t off);
```

Ce de parametri! Iată-i, pe rând:

| Parametru | Descriere |
| --- | --- |
| `addr` | Aceasta e adresa la care vrem să fie mapat fișierul. Cel mai bine e să-l setezi la `NULL` și să lași sistemul de operare să o aleagă pentru tine. Dacă îi spui să folosească o adresă care nu-i place sistemului de operare (de exemplu, dacă nu e un multiplu al mărimii paginii de memorie virtuală), îți va da o eroare. |
| `len` | Acest parametru e lungimea datelor pe care vrem să le mapăm în memorie. Poate fi orice lungime vrei. (Pe lângă asta: dacă `len` nu e un multiplu al mărimii paginii de memorie virtuală, vei primi un bloc rotunjit în sus la acea mărime. Bytes-ii în plus vor fi 0, iar schimbările pe care le faci în ei nu vor modifica fișierul.) |
| `prot` | Argumentul de „protecție” îți permite să spui ce fel de acces are acest proces la regiunea mapată în memorie. Poate fi o combinație, cu SAU pe biți, a următoarelor valori: `PROT_READ`, `PROT_WRITE` și `PROT_EXEC`, pentru permisiunile de citire, scriere și, respectiv, execuție. Valoarea dată aici trebuie să fie echivalentă cu modurile date în apelul de sistem `open()` folosit ca să obții file descriptorul, sau o submulțime a lor. |
| `flags` | Acestea sunt doar niște flag-uri diverse care pot fi setate pentru apelul de sistem. O să vrei să-l setezi la `MAP_SHARED` dacă plănuiești să împarți schimbările din fișier cu alte procese, sau la `MAP_PRIVATE` altfel. Dacă îl setezi la a doua variantă, procesul tău va primi o copie a regiunii mapate, așa că orice schimbare pe care o faci în ea nu se va vedea în fișierul original; deci celelalte procese nu le vor putea vedea. Nu vom vorbi deloc despre `MAP_PRIVATE` aici, fiindcă nu prea are legătură cu IPC-ul. |
| `fildes` | Aici pui file descriptorul pe care l-ai deschis mai devreme. |
| `off` | Acesta e offsetul din fișier de la care vrei să începi maparea. O restricție: *trebuie* să fie un multiplu al mărimii paginii de memorie virtuală. Mărimea paginii se poate obține cu un apel la `getpagesize()`. Reține că sistemele pe 32 de biți pot suporta fișiere cu mărimi care nu pot fi exprimate prin întregi fără semn pe 32 de biți, așa că acest tip e adesea un tip pe 64 de biți pe astfel de sisteme. |

Cât despre valorile returnate, cum probabil ai ghicit, `mmap()`
returnează `MAP_FAILED` la eroare (valoarea `-1`, convertită cum trebuie
ca să poată fi comparată) și setează `errno`. Altfel, returnează un
pointer la începutul datelor mapate.

În fine, fără alte introduceri, hai să facem un mic demo care mapează a
doua „pagină” a unui fișier în memorie. Întâi îi facem `open()` ca să
obținem file descriptorul, apoi folosim `getpagesize()` ca să aflăm
mărimea unei pagini de memorie virtuală și folosim această valoare
atât pentru `len`, cât și pentru `off`. Așa, vom începe maparea de la a
doua pagină și vom mapa lungimea unei pagini. (Pe mașina mea cu Linux,
mărimea paginii e de 4K.)

```c
#include <unistd.h>
#include <sys/types.h>
#include <sys/mman.h>

int fd, pagesize;
char *data;

fd = open("foo", O_RDONLY);
pagesize = getpagesize();
data = mmap((void*)0, pagesize, PROT_READ, MAP_SHARED, fd, pagesize);
```

După ce rulează bucata asta de cod, poți accesa primul byte din secțiunea
mapată a fișierului cu `data[0]`. Observă că aici au loc multe
conversii de tip. De exemplu, `mmap()` returnează `void*`, dar noi îl
tratăm ca pe un `char*`.

Mai observă că am mapat fișierul cu `PROT_READ`, deci avem acces doar la
citire. Orice încercare de a scrie în date (`data[0] = 'B'`, de exemplu)
va provoca o violare de segmentare (segmentation violation). Deschide
fișierul cu `O_RDWR` și cu `prot` setat la `PROT_READ|PROT_WRITE` dacă
vrei acces la date pentru citire și scriere.

## 12.2 Demaparea fișierului {#122-unmapping-the-file}

Există, desigur, o funcție `munmap()` ca să demapezi un fișier din
memorie:

```c
int munmap(void *addr, size_t len);
```

Ea doar demapează regiunea spre care arată `addr` (returnat de `mmap()`)
cu lungimea `len` (aceeași cu `len` dat lui `mmap()`). `munmap()`
returnează `-1` la eroare și setează variabila `errno`.

După ce ai demapat un fișier, orice încercare de a accesa datele prin
vechiul pointer se va termina cu un segmentation fault. Ai fost
avertizat!

O ultimă notă: fișierul va fi demapat automat când programul tău se
termină, desigur.

## 12.3 Iar concurența?! {#123-concurrency-again}

Dacă ai mai multe procese care modifică concurent datele din același
fișier, s-ar putea să ai necazuri. S-ar putea să trebuiască să [pui un
lock pe fișier](flocking.md) sau să folosești [semafoare](svsemaphores.md) ca să
controlezi accesul la fișier cât timp un proces se joacă cu el. Uită-te
în documentul despre [memoria
partajată](svshm.md#115-concurrency) pentru (foarte puțin) mai multe informații despre
concurență.

## 12.4 Un exemplu simplu {#124-a-simple-sample}

Ei bine, iar e vremea codului. Am aici un program demo care își mapează
propria sursă în memorie și afișează byte-ul aflat la offsetul pe care
îl dai în linia de comandă.

Programul limitează offseturile pe care le poți da la intervalul de la 0
până la lungimea fișierului. Lungimea fișierului se obține printr-un apel
la `stat()`, pe care poate nu l-ai mai văzut. El returnează o structură
plină cu informații despre fișier, iar unul dintre câmpuri e mărimea în
bytes. Destul de ușor.

Iată sursa pentru [`mmapdemo.c`](https://beej.us/guide/bgipc/source/examples/mmapdemo.c)[^1]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <fcntl.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <errno.h>

int main(int argc, char *argv[])
{
    int fd;
    off_t offset;
    char *data;
    struct stat sbuf;

    if (argc != 2) {
        fprintf(stderr, "usage: mmapdemo offset\n");
        exit(1);
    }

    if ((fd = open("mmapdemo.c", O_RDONLY)) == -1) {
        perror("open");
        exit(1);
    }

    if (stat("mmapdemo.c", &sbuf) == -1) {
        perror("stat");
        exit(1);
    }


    offset = atoi(argv[1]);
    if (offset < 0 || offset > sbuf.st_size-1) {
        fprintf(stderr, "mmapdemo: offset must be in the range 0-%d\n", \
                                                          sbuf.st_size-1);
        exit(1);
    }
    
    data = mmap((caddr_t)0, sbuf.st_size, PROT_READ, MAP_SHARED, fd, 0);
    if (data == MAP_FAILED) {
        perror("mmap");
        exit(1);
    }

    printf("byte at offset %ld is '%c'\n", offset, data[offset]);

    return 0;
}
```

Asta e tot. Compilează chestia aia și rulează programul cu o linie de comandă de
genul:

```text
$ mmapdemo 30
byte at offset 30 is 'e'
```

Te las pe tine să scrii niște programe chiar mișto cu acest apel de
sistem.

## 12.5 Mapare anonimă în memorie {#125-anonymous-memory-mapping}

Se poate face `mmap()` pe o regiune care **nu** are un fișier în spate.
E doar niște memorie umplută cu zerouri, la care ai dintr-odată acces.
Cam ca la `malloc()`, dar, cum vom vedea, cu o diferență mare și
importantă.

Pare ciudat să vrei asta (schimbările pe care le faci există doar în
memorie și nu se păstrează pe disc), dar de fapt e un mod frumos de a
pregăti niște memorie partajată între procese înrudite.

> **Reține că asta nu e suportat de POSIX.** Totuși, e definit în Linux
> și BSD (inclusiv MacOS), așa că acoperim destul de bine toate
> platformele populare.
>
> Atenție \#1: Unele platforme defineau în trecut `MAP_ANON`, dar cred că
> aproape toate au trecut acum și la `MAP_ANONYMOUS`. Așa că a doua e
> varianta mai portabilă.
>
> Atenție \#2: Unora dintre platforme nu le pasă ce dai ca file
> descriptor la mapările anonime, dar MacOS vrea să fie `-1`, așa că
> folosește-l pe ăsta.

(O altă utilizare pentru acest fel de `mmap()` e dacă îți scrii propriul
alocator de memorie, pe picior de egalitate cu `malloc()`. În cazul ăsta,
va trebui să iei bucăți de memorie direct de la sistemul de operare, iar
`mmap()` anonim e o cale excelentă de a face asta. Dar asta nu e IPC,
așa că nu intrăm în subiect.)

Hai să facem un demo. Programul ăsta va:

1.  Crea o bucată de memorie partajată, anonimă (adică fără un fișier
    în spate), folosind `mmap()`.
2.  Face fork unui proces copil care va:
    - Dormi o secundă
    - Afișa ce e în memoria partajată.
3.  Procesul părinte va:
    - Pune un șir în memoria partajată.
    - Aștepta să termine copilul.
4.  Apoi atât părintele, cât și copilul vor face `munmap()` pe memorie,
    eliberând-o.

Diferența mare, elefantul din cameră, e că nu apelăm nicăieri `open()`
și nu avem un file descriptor pe care să-l dăm lui `mmap()`. Îl vom seta
pur și simplu la `-1`, iar offsetul la `0`.

Iată sursa pentru [`mmap_anon.c`](https://beej.us/guide/bgipc/source/examples/mmap_anon.c)[^2]:

```c numbers
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <sys/wait.h>
#include <sys/mman.h>

#define DATA_LEN 128 // bytes

#ifndef MAP_ANONYMOUS
#define MAP_ANONYMOUS MAP_ANON
#endif

int main(void)
{
    char *data = mmap(NULL, DATA_LEN, PROT_READ|PROT_WRITE,
                      MAP_SHARED|MAP_ANONYMOUS, -1, 0);

    if (data == NULL) {
        perror("mmap");
        return 1;
    }

    switch (fork()) {
        case -1:
            perror("fork");
            return 1;
                
        case 0:
            puts("child: sleeping");
            // Snooze so it's very likely the parent wins the race
            sleep(1);
            puts("child: reading");
            printf("child: %s\n", data);
            break;

        default:
            puts("parent: writing");
            strcpy(data, "Hello from shared memory!");
            puts("parent: waiting");
            wait(NULL);
            break;
    }

    munmap(data, 128);
}
```

„Iar și iar concurența?!” Poate ai observat că nu există de fapt nicio
sincronizare între părinte și copil. Am trecut doar peste asta punând
copilul să doarmă, ca să putem fi foarte siguri că părintele scrisese
deja datele. Asta nu e destul de bun în niciun sens practic, așa că s-ar
putea să trebuiască să faci mai mult, cu semafoare sau ceva asemănător,
ca să obții coordonarea de care ai nevoie ca să nu explodeze totul.

Și, sincer, dacă ai acces la `pthreads`, folosește-l pur și simplu în
cazul ăsta. Orice altceva înseamnă doar să reinventezi roata.

## 12.6 Observații despre maparea în memorie {#126-observations-on-memory-mapping}

Aș fi neglijent dacă n-aș sublinia câteva aspecte interesante ale
folosirii fișierelor mapate pe Linux. În primul rând, memoria pe care
sistemul de operare o alocă pentru a stoca datele fișierului mapat e
*aceeași memorie* folosită pentru bufferele fișierului atunci când alte
procese fac operații `read()` și `write()`! Deși POSIX garantează că
`read()`-urile și `write()`-urile sunt atomice până la o anumită mărime,
garanția asta zboară pe fereastră când unele procese ocolesc cu totul
funcțiile POSIX!

În al doilea rând, fiindcă ocolim acele funcții POSIX, putem citi și
scrie conținutul bufferului fără să ținem cont de blocarea pe
înregistrări (record locking) care ar putea fi aplicată pe file
descriptor (cum am discutat într-o secțiune anterioară). De obicei, asta
nu e mare lucru: cine ar folosi fișiere mapate în memorie într-o
aplicație și blocare pe înregistrări în alta, când amândouă accesează
același fișier? Dacă documentația fișierului spune că cere blocare pe
înregistrări, atunci toate aplicațiile ar trebui s-o folosească. Totuși,
nimic nu împiedică o aplicație să folosească lock-urile de citire și de
scriere discutate mai devreme chiar înainte să actualizeze memoria care
aparține fișierului mapat.

În al treilea rând, fiindcă ocolim acele funcții POSIX (încep să sun ca
o placă stricată?), sistemul nu poate oferi strategii utile de citire în
avans (readahead) sau scriere amânată (writebehind). La momentul
scrierii, kernelurile Linux de la versiunea 4.x în sus *chiar*
implementează un algoritm care detectează când apar două erori de
pagină (page faults) alăturate într-un fișier mapat în memorie și face
un minim de citire în avans (doar două pagini, față de citirea în avans
configurabilă la nivelul sistemului de fișiere, care poate trece de
256KB). Scriere amânată nu există deloc, fiindcă nu există o cale
practică de a detecta când se scrie în pagini alăturate cu configurațiile
hardware actuale.

În sfârșit, având în vedere toate cele de mai sus, tot există motive
foarte puternice să folosești fișiere mapate în memorie. Principalul e
că astfel de fișiere sunt, prin definiție, „stocare persistentă”, adică
aplicațiile nu trebuie să scrie funcții lungi de `load()`/`save()`
pentru datele lor dacă folosesc fișiere mapate în memorie. Totuși, orice
date binare vor fi scrise într-un mod care depinde de platformă (cum e
endianness-ul), așa că acele fișiere probabil nu sunt portabile.

## 12.7 Rezumat {#127-summary}

Fișierele mapate în memorie pot fi foarte utile, mai ales pe sistemele
care nu suportă segmente de memorie partajată. De fapt, cele două sunt
foarte asemănătoare în cele mai multe privințe. (Fișierele mapate în
memorie ajung și pe disc, așa că asta ar putea fi chiar un avantaj, nu?)
Cu blocarea fișierelor sau cu semafoare, datele dintr-un fișier mapat în
memorie pot fi împărțite ușor între mai multe procese.

[^1]: <https://beej.us/guide/bgipc/source/examples/mmapdemo.c>

[^2]: <https://beej.us/guide/bgipc/source/examples/mmap_anon.c>
