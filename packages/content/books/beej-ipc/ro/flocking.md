# 7 Blocarea fișierelor {#7-file-locking}

Blocarea fișierelor îți dă un mecanism foarte simplu, dar incredibil de
util, ca să coordonezi accesul la fișiere. Înainte să intru în detalii,
lasă-mă să-ți spun câteva secrete despre blocarea fișierelor:

Există două tipuri de mecanisme de blocare: obligatorii (mandatory) și
consultative (advisory). Sistemele obligatorii chiar împiedică
`read()`-urile și `write()`-urile în fișier. Mai multe sisteme Unix le
au. Cu toate astea, o să le ignor în tot documentul ăsta și o să vorbesc
doar despre lock-urile consultative. Cu un sistem de lock-uri
consultative, procesele pot în continuare să citească din fișier și să
scrie în el cât timp e blocat. Inutil? Nu chiar, pentru că există o cale
prin care un proces poate verifica dacă există un lock înainte de o
citire sau o scriere. Vezi, e un fel de sistem de blocare *cooperativ*.
Asta ajunge lejer în aproape toate cazurile în care e nevoie de blocarea
fișierelor.

Acum că am lămurit asta, de aici încolo, ori de câte ori mă refer în
document la un lock, mă refer la lock-urile consultative. Și gata.

Acum hai să desfac un pic mai mult conceptul de lock. Există două tipuri
de lock-uri (consultative!): lock-uri de citire și lock-uri de scriere
(numite și lock-uri partajate, respectiv lock-uri exclusive). Lock-urile
de citire funcționează așa: nu se încurcă cu alte lock-uri de citire. De
exemplu, mai multe procese pot avea un fișier blocat pentru citire în
același timp. În schimb, când un proces are un lock de scriere pe un
fișier, niciun alt proces nu poate pune nici lock de citire, nici lock de
scriere până nu e eliberat. Un fel simplu de a te gândi la asta e că pot
fi mai mulți cititori în același timp, dar un singur scriitor odată.

Un ultim lucru înainte să începem: există multe feluri de a bloca
fișiere în sistemele Unix. System V preferă `lockf()`, care, personal,
mi se pare nașpa. Sistemele mai bune au `flock()`, care îți dă mai mult
control asupra lock-ului, dar tot are lipsuri pe ici, pe colo. Pentru
portabilitate și ca să fie totul complet, o să vorbesc despre cum blochezi
fișiere cu `fcntl()`. Totuși, te încurajez să folosești una dintre
funcțiile de nivel mai înalt, în stilul `flock()`, dacă îți ajunge, dar
vreau să-ți arăt, portabil, toată puterea pe care o ai la îndemână. (Dacă
Unix-ul tău System V nu are `fcntl()`-ul POSIX-esc, va trebui să
împaci informațiile de mai jos cu pagina de manual (man page) a lui
`lockf()`.)

## 7.1 Cum pui un lock {#71-setting-a-lock}

Funcția `fcntl()` face cam orice pe planeta asta, dar noi o s-o folosim
doar pentru blocarea fișierelor. Ca să pui lock-ul, completezi un
`struct flock` (declarat în `fcntl.h`) care descrie tipul de lock de care
ai nevoie, deschizi fișierul cu `open()` în modul potrivit și apelezi
`fcntl()` cu argumentele potrivite, *comme ça* (așa):

```c
struct flock fl = {
    .l_type   = F_WRLCK,  /* F_RDLCK, F_WRLCK, F_UNLCK      */
    .l_whence = SEEK_SET, /* SEEK_SET, SEEK_CUR, SEEK_END   */
    .l_start  = 0,        /* Offset from l_whence           */
    .l_len    = 0,        /* length, 0 = to EOF             */
    // .l_pid             /* PID holding lock; F_RDLCK only */
};
int fd;

fd = open("filename", O_WRONLY);

fcntl(fd, F_SETLKW, &fl);  /* F_GETLK, F_SETLK, F_SETLKW */
```

Ce s-a întâmplat? Hai să începem cu `struct flock`, pentru că
câmpurile lui *descriu* operația de blocare care are loc. Iată ce
înseamnă câteva câmpuri:

| Câmp | Descriere |
| :---: | --- |
| `l_type` | Aici spui ce tip de lock vrei să pui. E fie `F_RDLCK`, fie `F_WRLCK`, fie `F_UNLCK`, după cum vrei să pui un lock de citire, un lock de scriere sau să ștergi lock-ul. |
| `l_whence` | Câmpul ăsta stabilește de unde pornește câmpul `l_start` (e ca un offset pentru offset). Poate fi `SEEK_SET`, `SEEK_CUR` sau `SEEK_END`, pentru începutul fișierului, poziția curentă în fișier sau sfârșitul fișierului. |
| `l_start` | Ăsta e offset-ul de început al lock-ului, în octeți, față de `l_whence`. |
| `l_len` | Asta e lungimea zonei blocate, în octeți (care începe de la `l_start`, care e față de `l_whence`. |
| `l_pid` | ID-ul procesului care ține lock-ul. Îl pune kernel-ul când folosești comanda F_RDLCK. |

În exemplul nostru i-am spus să facă un lock de tip `F_WRLCK` (un lock
de scriere), pornind față de `SEEK_SET` (începutul fișierului), offset
`0`, lungime `0` (valoarea zero înseamnă „blochează până la sfârșitul
fișierului), cu PID-ul pus la `getpid()`.

Pasul următor e să deschizi fișierul cu `open()`, pentru că `flock()`
are nevoie de un file descriptor al fișierului care e blocat. Reține că,
atunci când deschizi fișierul, trebuie să-l deschizi în același *mod* pe
care l-ai cerut în lock, ca în tabelul de mai jos. Dacă deschizi
fișierul în modul greșit pentru un anumit tip de lock, `fcntl()` va
returna `-1` și `errno` va fi pus la `EBADF`.

| `.l_type` | Mod |
| :---: | --- |
| `F_RDLCK` | `O_RDONLY` sau `O_RDWR` |
| `F_WRLCK` | `O_WRONLY` sau `O_RDWR` |

În sfârșit, apelul `fcntl()` chiar pune, șterge sau citește lock-ul.
Vezi tu, al doilea argument (`cmd`) al lui `fcntl()` îi spune ce să facă
cu datele pe care i le dai în `struct flock`. Lista următoare rezumă ce
face fiecare `cmd` al lui `fcntl()`:

| `cmd` | Descriere |
| :---: | --- |
| `F_SETLKW` | Argumentul ăsta îi spune lui `fcntl()` să încerce să obțină lock-ul cerut în structura `struct flock`. Dacă lock-ul nu poate fi obținut (pentru că altcineva a blocat deja), `fcntl()` va aștepta (se va bloca) până se eliberează lock-ul, apoi îl va pune chiar el. E o comandă foarte utilă. Eu o folosesc tot timpul. |
| `F_SETLK` | Funcția asta e aproape identică cu `F_SETLKW`. Singura diferență e că asta nu așteaptă dacă nu poate obține un lock. Returnează imediat cu `-1`. Funcția asta poate fi folosită ca să ștergi un lock, punând câmpul `l_type` din `struct flock` la `F_UNLCK`. |
| `F_GETLK` | Dacă vrei doar să verifici dacă există un lock, dar nu vrei să pui unul, poți folosi comanda asta. Se uită prin toate lock-urile fișierului până găsește unul care intră în conflict cu lock-ul pe care l-ai dat în `struct flock`. Apoi copiază informațiile lock-ului cu care e conflict în `struct` și ți-l returnează. Dacă nu găsește niciun lock în conflict, `fcntl()` îți returnează `struct`-ul așa cum l-ai dat, doar că pune câmpul `l_type` la `F_UNLCK`. |

În exemplul nostru de mai sus apelăm `fcntl()` cu `F_SETLKW` ca argument,
așa că se blochează până poate pune lock-ul, apoi îl pune și merge mai
departe.

## 7.2 Cum ștergi un lock {#72-clearing-a-lock}

Uf! După toată blocăreala de mai sus, e timpul pentru ceva ușor:
deblocarea! De fapt, prin comparație, asta e floare la ureche. O să
refolosesc primul exemplu și o să adaug la sfârșit codul care deblochează:

```c
struct flock fl = {
    .l_type   = F_WRLCK,  /* F_RDLCK, F_WRLCK, F_UNLCK      */
    .l_whence = SEEK_SET, /* SEEK_SET, SEEK_CUR, SEEK_END   */
    .l_start  = 0,        /* Offset from l_whence           */
    .l_len    = 0,        /* length, 0 = to EOF             */
    // .l_pid             /* PID holding lock; F_RDLCK only */
};
int fd;

fd = open("filename", O_WRONLY);  /* get the file descriptor */
fcntl(fd, F_SETLKW, &fl);  /* set the lock, waiting if necessary */
.
.
.
fl.l_type = F_UNLCK;     /* tell it to unlock the region */
fcntl(fd, F_SETLK, &fl); /* set the region to unlocked   */
```

Am lăsat acolo vechiul cod de blocare, ca să se vadă bine contrastul,
dar îți dai seama că doar am schimbat câmpul `l_type` la `F_UNLCK`
(lăsându-le pe celelalte complet neschimbate!) și am apelat `fcntl()` cu
`F_SETLK` drept comandă. Ușor!

## 7.3 Un program demonstrativ {#73-a-demo-program}

Aici o să pun un program demonstrativ, `lockdemo.c`, care așteaptă ca
utilizatorul să apese Enter, apoi își blochează propria sursă, așteaptă
încă un Enter, apoi o deblochează. Rulând programul ăsta în două (sau
mai multe) ferestre, poți vedea cum interacționează programele în timp
ce așteaptă lock-uri.

Pe scurt, se folosește așa: dacă rulezi `lockdemo` fără argumente în
linia de comandă, încearcă să ia un lock de scriere (`F_WRLCK`) pe
sursa lui (`lockdemo.c`). Dacă îl pornești cu orice argumente în linia de
comandă, încearcă să ia un lock de citire (`F_RDLCK`) pe ea.

[Iată sursa](https://beej.us/guide/bgipc/source/examples/lockdemo.c)[^1]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <fcntl.h>
#include <unistd.h>

int main(int argc, char *argv[])
{
        struct flock fl = {
            .l_type = F_WRLCK,
            .l_whence = SEEK_SET,
            .l_start = 0,
            .l_len = 0,
        };
    int fd;

    if (argc > 1) 
        fl.l_type = F_RDLCK;

    if ((fd = open("lockdemo.c", O_RDWR)) == -1) {
        perror("open");
        exit(1);
    }

    printf("Press <RETURN> to try to get lock: ");
    getchar();
    printf("Trying to get lock...");

    if (fcntl(fd, F_SETLKW, &fl) == -1) {
        perror("fcntl");
        exit(1);
    }

    printf("got lock\n");
    printf("Press <RETURN> to release lock: ");
    getchar();

    fl.l_type = F_UNLCK;  /* set to unlock same region */

    if (fcntl(fd, F_SETLK, &fl) == -1) {
        perror("fcntl");
        exit(1);
    }

    printf("Unlocked.\n");

    close(fd);

    return 0;
}
```

Compilează drăcia asta și joacă-te cu ea în câteva ferestre. Observă că,
atunci când un `lockdemo` are un lock de citire, alte instanțe ale
programului își pot lua propriile lock-uri de citire fără nicio problemă.
Doar când e obținut un lock de scriere, celelalte procese nu mai pot lua
niciun fel de lock.

Încă un lucru de observat e că nu poți lua un lock de scriere dacă există
vreun lock de citire pe aceeași zonă a fișierului. Procesul care așteaptă
să ia lock-ul de scriere va aștepta până se șterg toate lock-urile de
citire. Una dintre urmări e că poți tot adăuga lock-uri de citire
(pentru că un lock de citire nu împiedică alte procese să ia lock-uri de
citire), iar procesele care așteaptă un lock de scriere vor sta acolo și
vor muri de foame. Nu există nicăieri vreo regulă care să te oprească să
adaugi mai multe lock-uri de citire dacă un proces așteaptă un lock de
scriere. Trebuie să fii atent.

În practică, totuși, probabil că o să folosești mai ales lock-uri de
scriere, ca să garantezi acces exclusiv la un fișier pentru scurt timp,
cât e actualizat; din ce am văzut eu, ăsta e cel mai des mod de a folosi
lock-urile. Și le-am văzut pe toate… mă rog, am văzut unul… unul mic… o
poză, mă rog, am auzit de ele.

## 7.4 Rezumat {#74-summary}

Lock-urile sunt beton. Uneori însă s-ar putea să ai nevoie de mai mult
control asupra proceselor tale într-o situație producător-consumator. Din
motivul ăsta, dacă nu din altul, ar trebui să citești documentul despre
[semafoarele](svsemaphores.md) System V (sau POSIX, dacă tot veni vorba;
nu sunt identice), dacă sistemul tău are o asemenea bestie. Îți dau
ceva mai cuprinzător și cel puțin la fel de bun ca funcționalitate ca
lock-urile pe fișiere.

[^1]: <https://beej.us/guide/bgipc/source/examples/lockdemo.c>
