# 3 Semnale {#3-signals}

Există o metodă, uneori utilă, prin care un proces îl poate sâcâi pe
altul: semnalele. Pe scurt, un proces poate „ridica” un semnal și îl
poate trimite altui proces. Handler-ul de semnal al procesului destinație
(o simplă funcție) e apelat și procesul se poate ocupa de semnal.

E un mecanism interesant de diferit față de ce poate ești obișnuit, în
sensul că programul tău poate merge fericit, făcând ce vrea el, și apoi
cineva ridică un semnal și programul tău e întrerupt. Codul tău poate fi
la jumătatea unei funcții care calculează π cu 1,21 giga-zecimale și
deodată se oprește din asta, iar controlul trece la o altă funcție pe
care ai scris-o (*handler-ul de semnal*) ca să trateze semnalul.

Iar când handler-ul de semnal returnează, controlul sare înapoi la
calculul lui π și continuă de unde a rămas. Sau poate programul pur și
simplu se termină! Depinde de semnal și de dacă și cum ai hotărât să-l
tratezi.

Diavolul stă în detalii, bineînțeles, iar în realitate ce ai voie să faci
în siguranță în handler-ul de semnal e destul de limitat. Cu toate
astea, semnalele sunt de folos.

De exemplu, un proces poate vrea să oprească temporar alt proces, și
asta se face trimițându-i semnalul `SIGSTOP`. Ca să continue, procesul
trebuie să primească semnalul `SIGCONT`[^1]. De unde știe procesul să
facă asta când primește un anumit semnal? Ei bine, multe semnale sunt
predefinite și procesul are un handler de semnal implicit care se ocupă
de ele.

Un handler implicit? Da. Ia de exemplu `SIGINT`. E semnalul de întrerupere
pe care îl primește un proces când utilizatorul apasă `CTRL-C`. Handler-ul
de semnal implicit pentru `SIGINT` face ca procesul să iasă! Îți sună
cunoscut? Ei bine, cum îți imaginezi, poți suprascrie semnalul `SIGINT`
ca să facă ce vrei tu (sau chiar nimic!) Ai putea face ca procesul tău
să afișeze „Întrerupere?! Nici gând, frate!” („No way, Jose!”) și să-și
vadă vesel de treabă.

Așa că acum știi că poți face ca procesul tău să răspundă la aproape
orice semnal în aproape orice fel vrei. Firește, există excepții,
pentru că altfel ar fi prea ușor de înțeles. Ia mereu popularul
`SIGKILL`, semnalul \#9. Ai tastat vreodată „`kill -9 nnnn`” ca să omori
un proces scăpat de sub control cu numărul `nnnn`? Îi trimiteai
`SIGKILL`. Poate îți amintești și că niciun proces nu scapă de un
„`kill -9`”, și ai avea dreptate. `SIGKILL` e unul dintre semnalele
pentru care **nu poți** adăuga un handler de semnal propriu.
`SIGSTOP`-ul pomenit mai sus e și el în categoria asta.

(Paranteză: folosești des comanda Unix `kill` fără să spui ce semnal să
trimită... deci ce semnal e? Răspunsul: `SIGTERM`. Poți scrie propriul
handler pentru `SIGTERM`, ca procesul tău să nu răspundă la un „`kill`”
obișnuit, iar utilizatorul să fie nevoit să folosească „`kill -9`” ca să
termine procesul.)

Sunt toate semnalele predefinite? Dacă vrei să trimiți unui proces un
semnal cu o semnificație pe care doar tu o înțelegi? Există două
semnale care nu sunt rezervate: `SIGUSR1` și `SIGUSR2`. Ești liber să le
folosești pentru ce vrei și să le tratezi cum alegi. (De exemplu,
programul meu de CD player ar putea răspunde la `SIGUSR1` trecând la
piesa următoare. Așa, l-aș putea controla din linia de comandă tastând
„`kill -SIGUSR1 nnnn`”.)

## 3.1 Prinderea semnalelor, de plăcere și pentru profit! {#31-catching-signals-for-fun-and-profit}

Cum ghicești, comanda Unix „kill” e o cale de a trimite semnale unui
proces. Printr-o coincidență absolut incredibilă, există un apel de
sistem numit `kill()` care face exact același lucru. Primește ca
argumente un număr de semnal (așa cum e definit în `signal.h`) și un ID
de proces. Mai există și o rutină de bibliotecă numită `raise()` care
poate fi folosită ca să ridici un semnal în același proces.

Întrebarea arzătoare rămâne: cum prinzi un `SIGTERM` lansat în viteză?
Trebuie să apelezi `sigaction()` și să-i spui toate detaliile murdare:
ce semnal vrei să prinzi și ce funcție vrei să apelezi ca să-l tratezi.

Uite cum arată `sigaction()`, pe bucăți:

```c
int sigaction(int sig, const struct sigaction *act,
              struct sigaction *oact);
```

Primul parametru, `sig`, e semnalul de prins. Poate fi (probabil
„ar trebui” să fie) un nume simbolic din `signal.h`, ceva de genul
`SIGINT`. Asta e partea ușoară.

Următorul câmp, `act`, e un pointer la un `struct sigaction` care are o
grămadă de câmpuri pe care le poți completa ca să controlezi cum se
comportă handler-ul de semnal. (În `struct` e inclus și un pointer la
funcția handler de semnal însăși.)

În fine, `oact` poate fi `NULL`, dar dacă nu e, returnează informațiile
despre handler-ul de semnal *vechi*, cel care era pus înainte. E util
dacă vrei să pui la loc handler-ul de semnal anterior mai târziu.

O să ne concentrăm pe aceste trei câmpuri din `struct sigaction`:

| Semnal | Descriere |
| --- | --- |
| `sa_handler` | Funcția handler de semnal |
| `sa_mask` | Un set de semnale de blocat cât timp e tratat acesta |
| `sa_flags` | Flag-uri care schimbă comportamentul handler-ului, sau `0` |

`sa_handler` e un pointer la o funcție care returnează `void` și
primește un singur parametru `int` (care o să conțină numărul semnalului
pe care îl tratează. Poți pune și `SIG_IGN` ca să ignori semnalul, sau
`SIG_DEF` ca să-l pui pe acțiunea implicită.

Și câmpul ăla, `sa_mask`? Când tratezi un semnal, poate vrei să blochezi
livrarea altor semnale, și poți face asta adăugându-le în `sa_mask`. E
un „set”, ceea ce înseamnă că poți folosi operațiile obișnuite pe
seturi ca să lucrezi cu el: `sigemptyset()`, `sigfillset()`,
`sigaddset()`, `sigdelset()` și `sigismember()`. În exemplul ăsta, doar
golim setul și nu blocăm alte semnale.

Exemplele ajută mereu! Uite unul care tratează `SIGINT`, care poate fi
trimis apăsând `^C`, numit [`sigint.c`](https://beej.us/guide/bgipc/source/examples/sigint.c)[^2]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <errno.h>
#include <signal.h>

void sigint_handler(int sig)
{
    (void)sig;
    const char msg[] = "Ahhh! SIGINT!\n";
    write(1, msg, sizeof msg  - 1);
}

int main(void)
{
    char s[200];
    struct sigaction sa = {
        .sa_handler = sigint_handler,
        .sa_flags = 0, // or SA_RESTART
    };
    sigemptyset(&sa.sa_mask);

    if (sigaction(SIGINT, &sa, NULL) == -1) {
        perror("sigaction");
        exit(1);
    }

    printf("Enter a string:\n");

    if (fgets(s, sizeof s, stdin) == NULL)
        perror("fgets");
    else 
        printf("You entered: %s\n", s);

    return 0;
}
```

Programul are două funcții: `main()`, care pune handler-ul de semnal
(cu apelul `sigaction()`), și `sigint_handler()`, care e chiar handler-ul
de semnal.

Ce se întâmplă când îl rulezi? Dacă ești în mijlocul scrierii unui
string și apeși `^C`, apelul `gets()` eșuează și pune variabila globală
`errno` pe `EINTR`. În plus, `sigint_handler()` e apelat și își face
treaba, așa că vezi de fapt:

```text
Enter a string:
the quick brown fox jum^CAhhh! SIGINT!
fgets: Interrupted system call
```

Și apoi iese. Hei, ce fel de handler e ăsta, dacă oricum iese?

Ei bine, aici intră în joc câteva lucruri. Mai întâi, o să observi că
handler-ul de semnal a fost apelat, pentru că a afișat „Ahhh! SIGINT!”.
Dar apoi `fgets()` returnează o eroare, și anume `EINTR`, sau
„Interrupted system call” (apel de sistem întrerupt). Vezi tu, unele
apeluri de sistem pot fi întrerupte de semnale, iar când se întâmplă
asta, returnează o eroare. S-ar putea să vezi cod ca ăsta (dat uneori ca
exemplu de folosire scuzabilă a lui `goto`):

```c
restart:
    if (some_system_call() == -1) {
        if (errno == EINTR) goto restart;
        perror("some_system_call");
        exit(1);
    }
```

În loc să folosești `goto` așa, ai putea pune în `sa_flags` și
`SA_RESTART`. De exemplu, dacă schimbăm codul handler-ului de `SIGINT`
să arate așa:

```c
    sa.sa_flags = SA_RESTART;
```

Atunci rularea arată mai degrabă așa:

```text
Enter a string:
Hello^CAhhh! SIGINT!
Er, hello!^CAhhh! SIGINT!
This time fer sure!
You entered: This time fer sure!
```

Unele apeluri de sistem pot fi întrerupte, iar unele pot fi repornite.
Depinde de sistem.

## 3.2 Și cu `signal()` cum rămâne {#32-what-about-signal}

ANSI C definește o funcție numită `signal()` care poate fi folosită ca
să prinzi semnale. Nu e la fel de fiabilă sau de completă ca
`sigaction()`, așa că, în general, folosirea lui `signal()` nu e
recomandată.

## 3.3 Câteva semnale care să te facă popular {#33-some-signals-to-make-you-popular}

Uite o listă de semnale pe care (cel mai probabil) le ai la dispoziție:

| Semnal | Descriere |
| :---: | --- |
| `SIGABRT` | Semnal de abandonare a procesului. |
| `SIGALRM` | Ceas deșteptător. |
| `SIGFPE` | Operație aritmetică eronată. |
| `SIGHUP` | Închiderea legăturii (hangup). |
| `SIGILL` | Instrucțiune ilegală. |
| `SIGINT` | Semnal de întrerupere de la terminal. |
| `SIGKILL` | Omorâre (nu poate fi prins sau ignorat). |
| `SIGPIPE` | Scriere într-un pipe pe care nu-l citește nimeni. |
| `SIGQUIT` | Semnal de ieșire de la terminal. |
| `SIGSEGV` | Referință invalidă la memorie. |
| `SIGTERM` | Semnal de terminare. |
| `SIGUSR1` | Semnal definit de utilizator 1. |
| `SIGUSR2` | Semnal definit de utilizator 2. |
| `SIGCHLD` | Procesul copil s-a terminat sau s-a oprit. |
| `SIGCONT` | Continuă execuția, dacă e oprit. |
| `SIGSTOP` | Oprește execuția (nu poate fi prins sau ignorat). |
| `SIGTSTP` | Semnal de oprire de la terminal. |
| `SIGTTIN` | Un proces din fundal încearcă să citească. |
| `SIGTTOU` | Un proces din fundal încearcă să scrie. |
| `SIGBUS` | Eroare de magistrală. |
| `SIGPOLL` | Eveniment care poate fi urmărit (pollable). |
| `SIGPROF` | A expirat timer-ul de profilare. |
| `SIGSYS` | Apel de sistem greșit. |
| `SIGTRAP` | Capcană de urmărire/breakpoint. |
| `SIGURG` | Sunt disponibile date cu lățime de bandă mare pe un socket. |
| `SIGVTALRM` | A expirat timer-ul virtual. |
| `SIGXCPU` | S-a depășit limita de timp de CPU. |
| `SIGXFSZ` | S-a depășit limita de mărime a fișierului. |

Fiecare semnal are propriul handler de semnal implicit, al cărui
comportament e descris în paginile de manual (man pages) de pe sistemul
tău.

## 3.4 Dragonii reentranței {#34-the-dragons-of-reentrancy}

Dacă ești ocupat să faci ceva cu date globale sau statice (să-i zicem
variabilei ăleia `alvin`) și apoi ești întrerupt, ce se întâmplă dacă
handler-ul *și el* modifică `alvin`? Iar apoi handler-ul returnează și
cineva s-a jucat cu `alvin` pe la spatele tău! Și funcția ta n-are cum
să afle! Mai rău, structurile de date mari pot fi scrise doar *parțial*
în momentul în care e apelat handler-ul, ceea ce duce la date rupte și
la o stare amestecată îngrozitor.

Le spunem *probleme de reentranță*.

Ce înseamnă asta? Dacă îmi dai voie, o să citez leneș
[articolul de pe Wikipedia despre reentranță](https://en.wikipedia.org/wiki/Reentrancy_(computing))[^3]:

> Codul reentrant e gândit să fie sigur și previzibil când mai multe
> instanțe ale aceleiași funcții sunt apelate simultan sau în succesiune
> rapidă. Un program de calculator sau o subrutină se numește reentrant
> dacă mai multe invocări pot rula în siguranță concurent pe mai multe
> procesoare, sau dacă, pe un sistem cu un singur procesor, execuția sa
> poate fi întreruptă și o nouă execuție a sa poate fi pornită în
> siguranță (se poate „reintra” în el). Întreruperea poate fi cauzată de
> o acțiune internă, cum ar fi un salt sau un apel \[…\], sau de o
> acțiune externă, cum ar fi o întrerupere sau un semnal.

[Uite un exemplu artificial](https://beej.us/guide/bgipc/source/examples/sigcount.c)[^4], listat parțial mai jos.
Funcția `increment()` nu e reentrantă față de semnalele asincrone.

Imaginează-ți funcția `increment()` mărind încet variabila globală
`count`. Dar stai! Dacă handler-ul de semnal se declanșează exact acum,
o să pună în `count` ceva la care `increment()` nu se așteaptă! Și
atunci totul explodează.

(Ajungem la `volatile sig_atomic_t` mai târziu; deocamdată presupune că
e `int`.)

```c
volatile sig_atomic_t count;

void handler(int sig)
{
    (void)sig;

    count = 123;
}

void increment(void)
{
    int next_count = count + 1;

    printf("Count is %d, next should be %d\n", count, next_count);

    // Sleep to slow down time to demo the problem
    sleep(2);
    count++;

    if (count == next_count)
        puts("Everything is swell!");
    else
        printf("%d != %d! Aaa! ERROR DOES NOT COMPUTE!\n", count,
            next_count);
}
```

Ce reții de aici: de fiecare dată când depinzi de un fel de stare
partajată, poți avea probleme cu semnalele dacă handler-ul de semnal se
joacă și el cu starea aia partajată.

[Uite încă un exemplu, cu `strtok()`](https://beej.us/guide/bgipc/source/examples/sigstrtok.c)[^5], o funcție
cunoscută pentru faptul că nu e reentrantă.

```c
void handler(int sig)
{
    (void)sig;

    char x[] = "Hello, world!";
    char *token;

    if ((token = strtok(x, " ")) != NULL) do {
        write(1, "In handler: ", 12);
        write(1, token, strlen(token));
        write(1, "\n", 1);
    } while ((token = strtok(NULL, " ")) != NULL);
}

void tokenizer(void)
{
    char s[] = "The quick brown fox jumped over the lazy dogs";
    char *token;

    if ((token = strtok(s, " ")) != NULL) do {
        printf("In main: %s\n", token);
        // Sleep to slow down time to demo the problem
        sleep(1);
    } while ((token = strtok(NULL, " ")) != NULL);

    puts("Done tokenizing");
}
```

Să zicem că la două secunde după ce a început funcția `tokenizer()`, e
apelat handler-ul de semnal. `handler()` își face propria împărțire în
token-uri a propriului string și afișează token-urile[^6].

Dacă totul ar merge bine și cu cap, am vedea output-ul ăsta (dar nu-l
vedem):

```text
In main: The
In main: quick
In handler: Hello,
In handler: world!
In main: brown
In main: fox
In main: jumped
In main: over
In main: the
In main: lazy
In main: dogs
Done tokenizing
```

Vezi cum a apărut semnalul, a fost tratat, iar `tokenizer()` a continuat
pur și simplu de unde rămăsese? Ar fi minunat, nu?

În schimb vedem asta (probabil):

```text
In main: The
In main: quick
In handler: Hello,
In handler: world!
Done tokenizing
```

Unde e restul?

Ei bine, `strtok()` ține o stare internă într-o variabilă `static`.
Funcția noastră `tokenizer()` se aștepta ca starea să fie într-un
anumit fel, iar handler-ul de semnal a suprascris-o, așa că
`tokenizer()` s-a purtat urât.

Și asta face ca `strtok()` să nu fie reentrantă (și, prin asociere, nici
`tokenizer()` nu e reentrantă).

Totuși, reparația e ușoară. Ne trebuie doar o versiune reentrantă a lui
`strtok()`, care să nu aibă o stare internă partajată. Și avem una:
`strtok_r()`. Cu ea, starea e a *noastră* și i-o dăm lui `strtok_r()`
s-o folosească. Fiecare parte a codului care vrea o buclă cu
`strtok_r()` o să aibă propria stare și nimeni n-o să calce pe nimeni
pe bătături.

Uite codul cu `strtok_r()` pentru funcția `tokenizer()` (e asemănător
pentru funcția `handler()`):

```c
    char *lasts;

    if ((token = strtok_r(s, " ", &lasts)) != NULL) do {
        printf("In main: %s\n", token);
        // Sleep to slow down time to demo the problem
        sleep(1);
    } while ((token = strtok_r(NULL, " ", &lasts)) != NULL);
```

Vezi cum ne ținem singuri evidența stării în `lasts`? Dacă înlocuiești
toate `strtok()`-urile cu `strtok_r()` în programul demonstrativ, o să
meargă cum trebuie, pentru că tot ce folosesc atât `handler()`, cât și
`tokenizer()` e reentrant.

## 3.5 Date globale partajate {#35-shared-global-data}

Nu poți modifica în siguranță nicio dată partajată (de exemplu, globală),
cu o excepție notabilă: variabilele declarate cu clasa de stocare și
tipul `volatile sig_atomic_t`. E un tip întreg care ține un anumit
interval de valori; standardul C garantează că poți ține cel puțin de
la 0 la 127, inclusiv. Dar intervalul real depinde de sistem și de faptul
că tipul are sau nu semn. (Te poți uita la `SIG_ATOMIC_MIN` și
`SIG_ATOMIC_MAX` ca să vezi care sunt limitele tale.)

Standardul e foarte prudent. Practic spune că faci ceva foarte rău dacă
faci cu datele globale altceva decât să atribui o valoare unei variabile
de tipul `volatile sig_atomic_t`. Dar asta nu e *chiar* așa. *Probabil*
e sigur și să citești variabila, dar ține minte că, din clipa în care
și citești, și scrii aceeași variabilă, te expui clar unor condiții de
cursă (race conditions), în funcție de cine altcineva mai citește și
modifică valorile alea.

O altă excepție sunt datele globale partajate care nu se schimbă
niciodată. Dacă pui niște variabile globale înainte să instalezi
handler-ul de semnal și nu le schimbi niciodată valorile, atunci
handler-ul de semnal le poate citi fără grijă. Pot fi de orice tip.

Uite un exemplu care tratează `SIGUSR1` punând un flag global, care e
apoi verificat în bucla principală ca să vedem dacă handler-ul a fost
apelat. E [`sigusr.c`](https://beej.us/guide/bgipc/source/examples/sigusr.c)[^7]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <errno.h>
#include <signal.h>

volatile sig_atomic_t got_usr1;

void sigusr1_handler(int sig)
{
    got_usr1 = 1;
}

int main(void)
{
    struct sigaction sa = {
        .sa_handler = sigusr1_handler,
        .sa_flags = 0, // or SA_RESTART
    };
    sigemptyset(&sa.sa_mask);

    got_usr1 = 0;

    if (sigaction(SIGUSR1, &sa, NULL) == -1) {
        perror("sigaction");
        exit(1);
    }

    while (!got_usr1) {
        printf("PID %d: working hard...\n", getpid());
        sleep(1);
    }

    printf("Done in by SIGUSR1!\n");

    return 0;
}
```

Pornește-l într-o fereastră și apoi folosește `kill -USR1` în altă
fereastră ca să-l omori. Programul `sigusr` își afișează, foarte comod,
ID-ul de proces, ca să-l poți da lui `kill`:

```text
$ sigusr
PID 5023: working hard...
PID 5023: working hard...
PID 5023: working hard...
```

Apoi, în cealaltă fereastră, trimite-i semnalul `SIGUSR1`:

```text
$ kill -USR1 5023
```

Și programul ar trebui să răspundă:

```text
PID 5023: working hard...
PID 5023: working hard...
Done in by SIGUSR1!
```

(Iar răspunsul ar trebui să vină imediat, chiar dacă tocmai a fost
apelat `sleep()`: `sleep()` e întrerupt de semnale.)

E puțin contraintuitiv să structurezi codul așa. N-ar trebui ca
handler-ul să conțină toată logica de tratare, și nu altă bucată de cod?
Ce se întâmplă dacă semnalul e ridicat când rulează alt cod, care nu e
în stare să-l trateze?

E un mic dezavantaj, dar structura asta are un mare câștig: *pa-pa,
probleme de reentranță!* Și asta nu e deloc rău.

### 3.5.1 Siguranța la semnale asincrone {#351-asynchronous-signal-safety}

Cu toate capcanele de reentranță în care poți cădea, trebuie să fii
atent când apelezi funcții din handler-ul de semnal și, de fapt, și
când handler-ul tău modifică vreo stare globală pe care alte funcții ar
putea s-o folosească.

Funcțiile alea trebuie să fie *async-signal-safe*, ceea ce înseamnă, în
general, că funcția nu face nimic care ar putea cauza probleme de
reentranță.

În general, probabil că nu ești async-signal-safe dacă faci oricare
dintre lucrurile astea:

- Modifici o variabilă globală care nu e atomică în funcția ta.
- Citești o variabilă globală care nu e constantă și nu e atomică.
- Folosești date `static` în funcția ta sau în handler-ul tău.
- Apelezi orice altă funcție care nu e async-signal-safe.

E destul de limitat.

Poate te întrebi, de exemplu, de ce handler-ul de semnal din exemplul
meu de mai devreme a apelat `write()` ca să afișeze mesajul, și nu
`printf()`. Ei bine, răspunsul e că POSIX spune că `write()` e
async-signal-safe (deci poate fi apelat în siguranță din handler), pe
când `printf()` nu e.

Funcțiile de bibliotecă și apelurile de sistem care sunt
async-signal-safe și pot fi apelate din handler-ele tale de semnal sunt
(trage aer în piept):

`_Exit()`, `_exit()`, `abort()`, `accept()`, `access()`, `aio_error()`,
`aio_return()`, `aio_suspend()`, `alarm()`, `bind()`, `cfgetispeed()`,
`cfgetospeed()`, `cfsetispeed()`, `cfsetospeed()`, `chdir()`, `chmod()`,
`chown()`, `clock_gettime()`, `close()`, `connect()`, `creat()`,
`dup()`, `dup2()`, `execle()`, `execve()`, `fchmod()`, `fchown()`,
`fcntl()`, `fdatasync()`, `fork()`, `fpathconf()`, `fstat()`, `fsync()`,
`ftruncate()`, `getegid()`, `geteuid()`, `getgid()`, `getgroups()`,
`getpeername()`, `getpgrp()`, `getpid()`, `getppid()`, `getsockname()`,
`getsockopt()`, `getuid()`, `kill()`, `link()`, `listen()`, `lseek()`,
`lstat()`, `mkdir()`, `mkfifo()`, `open()`, `pathconf()`, `pause()`,
`pipe()`, `poll()`, `posix_trace_event()`, `pselect()`, `raise()`,
`read()`, `readlink()`, `recv()`, `recvfrom()`, `recvmsg()`, `rename()`,
`rmdir()`, `select()`, `sem_post()`, `send()`, `sendmsg()`, `sendto()`,
`setgid()`, `setpgid()`, `setsid()`, `setsockopt()`, `setuid()`,
`shutdown()`, `sigaction()`, `sigaddset()`, `sigdelset()`,
`sigemptyset()`, `sigfillset()`, `sigismember()`, `sleep()`, `signal()`,
`sigpause()`, `sigpending()`, `sigprocmask()`, `sigqueue()`, `sigset()`,
`sigsuspend()`, `sockatmark()`, `socket()`, `socketpair()`, `stat()`,
`symlink()`, `sysconf()`, `tcdrain()`, `tcflow()`, `tcflush()`,
`tcgetattr()`, `tcgetpgrp()`, `tcsendbreak()`, `tcsetattr()`,
`tcsetpgrp()`, `time()`, `timer_getoverrun()`, `timer_gettime()`,
`timer_settime()`, `times()`, `umask()`, `uname()`, `unlink()`,
`utime()`, `wait()`, `waitpid()` și `write()`.

Bineînțeles, poți apela propriile tale funcții din handler-ul de semnal
(cât timp sunt async-signal-safe și nu apelează funcții care nu sunt
async-signal-safe).

În capitolul următor, o să ne uităm la câteva tipare pentru a reacționa
în siguranță când e ridicat un semnal.

## 3.6 Ce am trecut în grabă {#36-what-i-have-glossed-over}

Aproape tot. Sunt o grămadă de flag-uri, semnale de timp real,
amestecul semnalelor cu thread-urile, mascarea semnalelor, `longjmp()`
și semnalele, și altele. Am totuși încă un capitol după ăsta, cu
material mai aprofundat, dar aș putea face un ghid întreg doar din
subiectul ăsta!

Bineînțeles, ăsta e doar un ghid „de început”, dar, într-o ultimă
încercare disperată de a-ți da mai multe informații, uite o listă de
pagini de manual cu mai multe detalii:

Tratarea semnalelor:

- [`sigaction()`](https://man.archlinux.org/man/sigaction.2)[^8]
- [`sigwait()`](https://man.archlinux.org/man/sigwait.3)[^9]
- [`sigwaitinfo()`](https://man.archlinux.org/man/sigwaitinfo.2)[^10]
- [`sigtimedwait()`](https://man.archlinux.org/man/sigtimedwait.2)[^11]
- [`sigsuspend()`](https://man.archlinux.org/man/sigsuspend.2)[^12]
- [`sigpending()`](https://man.archlinux.org/man/sigpending.2)[^13]

Trimiterea semnalelor:

- [`kill()`](https://man.archlinux.org/man/kill.2)[^14]
- [`raise()`](https://man.archlinux.org/man/raise.3)[^15]
- [`sigqueue()`](https://man.archlinux.org/man/sigqueue.3)[^16]

Operații pe seturi:

- [`sigemptyset()`](https://man.archlinux.org/man/sigemptyset.3)[^17]
- [`sigfillset()`](https://man.archlinux.org/man/sigfillset.3)[^18]
- [`sigaddset()`](https://man.archlinux.org/man/sigaddset.3)[^19]
- [`sigdelset()`](https://man.archlinux.org/man/sigdelset.3)[^20]
- [`sigismember()`](https://man.archlinux.org/man/sigismember.3)[^21]

Altele:

- [`sigprocmask()`](https://man.archlinux.org/man/sigprocmask.2)[^22]
- [`sigaltstack()`](https://man.archlinux.org/man/sigaltstack.2)[^23]
- [`siginterrupt()`](https://man.archlinux.org/man/siginterrupt.3)[^24]
- [`sigsetjmp()`](https://man.archlinux.org/man/sigsetjmp.3)[^25]
- [`siglongjmp()`](https://man.archlinux.org/man/siglongjmp.3)[^26]
- [`signal()`](https://man.archlinux.org/man/signal.2)[^27]

[^1]: O curiozitate: când apeși `CTRL-Z` în terminal în timp ce rulezi
    un program în prim-plan, se trimite un `SIGSTOP` procesului
    respectiv, iar shell-ul raportează că e oprit sau suspendat. Dacă
    apoi tastezi `fg`, procesul revine în prim-plan și primește
    `SIGCONT` ca să continue de unde a rămas.

[^2]: <https://beej.us/guide/bgipc/source/examples/sigint.c>

[^3]: <https://en.wikipedia.org/wiki/Reentrancy_(computing)>

[^4]: <https://beej.us/guide/bgipc/source/examples/sigcount.c>

[^5]: <https://beej.us/guide/bgipc/source/examples/sigstrtok.c>

[^6]: Și folosește `write()` pentru că `printf()` nu e reentrant!

[^7]: <https://beej.us/guide/bgipc/source/examples/sigusr.c>

[^8]: <https://man.archlinux.org/man/sigaction.2>

[^9]: <https://man.archlinux.org/man/sigwait.3>

[^10]: <https://man.archlinux.org/man/sigwaitinfo.2>

[^11]: <https://man.archlinux.org/man/sigtimedwait.2>

[^12]: <https://man.archlinux.org/man/sigsuspend.2>

[^13]: <https://man.archlinux.org/man/sigpending.2>

[^14]: <https://man.archlinux.org/man/kill.2>

[^15]: <https://man.archlinux.org/man/raise.3>

[^16]: <https://man.archlinux.org/man/sigqueue.3>

[^17]: <https://man.archlinux.org/man/sigemptyset.3>

[^18]: <https://man.archlinux.org/man/sigfillset.3>

[^19]: <https://man.archlinux.org/man/sigaddset.3>

[^20]: <https://man.archlinux.org/man/sigdelset.3>

[^21]: <https://man.archlinux.org/man/sigismember.3>

[^22]: <https://man.archlinux.org/man/sigprocmask.2>

[^23]: <https://man.archlinux.org/man/sigaltstack.2>

[^24]: <https://man.archlinux.org/man/siginterrupt.3>

[^25]: <https://man.archlinux.org/man/sigsetjmp.3>

[^26]: <https://man.archlinux.org/man/siglongjmp.3>

[^27]: <https://man.archlinux.org/man/signal.2>
