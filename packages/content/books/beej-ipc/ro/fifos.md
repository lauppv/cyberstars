# 6 FIFO-uri {#6-fifos}

Un FIFO („First In, First Out”, adică primul intrat, primul ieșit,
pronunțat „Fai-Fou”) e numit uneori și *pipe cu nume (named pipe)*.
Adică e ca un [pipe](pipes.md), doar că are un nume! În cazul ăsta,
numele e cel al unui fișier pe care mai multe procese îl pot deschide cu
`open()` ca să citească din el și să scrie în el.

Partea asta din urmă a FIFO-urilor e gândită ca să ocolească unul dintre
neajunsurile pipe-urilor obișnuite: nu poți apuca un capăt al unui pipe
obișnuit creat de un proces cu care n-ai nicio legătură. Uite, dacă
rulez două copii separate ale unui program, amândouă pot apela `pipe()`
cât vor și tot nu vor putea vorbi una cu alta. (Asta pentru că trebuie
să faci `pipe()`, apoi `fork()`, ca să obții un proces copil care poate
comunica cu părintele prin pipe.) Cu FIFO-urile însă, fiecare proces,
chiar fără nicio legătură cu celelalte, poate pur și simplu să deschidă
pipe-ul cu `open()` și să trimită date prin el.

## 6.1 S-a născut un FIFO nou {#61-a-new-fifo-is-born}

Pentru că FIFO-ul e de fapt un fișier pe disc, trebuie să faci niște
chestii mai fițoase ca să-l creezi. Nu e chiar așa de greu. Trebuie doar
să apelezi `mkfifo()` cu argumentele potrivite. Iată un apel `mkfifo()`
care creează un FIFO:

```c
mkfifo("myfifo", 0644);
```

În exemplul de mai sus, fișierul FIFO se va numi „`myfifo`”. Al doilea
argument stabilește permisiunile de acces la fișier (644 în octal, adică
`rw-r--r--`), care pot fi date și combinând cu OR macro-uri din
`sys/stat.h`. Permisiunea asta e exact ca aceea pe care ai pune-o cu
comanda `chmod`.

(O paranteză: un FIFO poate fi creat și din linia de comandă, cu
comanda Unix `mkfifo`.)

### 6.1.1 O notă istorică: `mknod` {#611-a-historical-note-mknod}

Modul original de a face un FIFO era cu `mknod()`, dar acesta e
învechit (deprecated). Deocamdată, cele două apeluri sunt echivalente:

```c
mknod("myfifo", S_IFIFO | 0644, 0);   // old way
mkfifo("myfifo", 0644);               // new way
```

În cazul apelului `mknod()`, trebuia să muncești un pic mai mult: dădeai
modul de creare în al doilea argument (în plus un OR cu S_IFIFO) și un
număr de dispozitiv ca ultim argument. Ultimul argument e ignorat când
creezi un FIFO, așa că poți pune acolo ce vrei.

Dar ar trebui să folosești `mkfifo()` ca să faci FIFO-uri, dacă sistemul
tău îl are.

## 6.2 Producători și consumatori {#62-producers-and-consumers}

Odată ce FIFO-ul a fost creat, un proces poate porni și îl poate deschide
pentru citire sau scriere cu apelul de sistem obișnuit `open()`.

Cum procesul e mai ușor de înțeles după ce bagi niște cod la burtă, îți
prezint aici două programe care trimit date printr-un FIFO. Unul e
`speak.c`, care trimite date prin FIFO, iar celălalt se numește
`tick.c`, pentru că suge datele din FIFO, ca o căpușă (tick).

Iată [`speak.c`](https://beej.us/guide/bgipc/source/examples/speak.c)[^1]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>
#include <fcntl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <unistd.h>

#define FIFO_NAME "american_maid"

int main(void)
{
    char s[300];
    int num, fd;

    mkfifo(FIFO_NAME, 0644);

    printf("waiting for readers...\n");
    fd = open(FIFO_NAME, O_WRONLY);
    printf("got a reader--type some stuff\n");

    while (gets(s), !feof(stdin)) {
        if ((num = write(fd, s, strlen(s))) == -1)
            perror("write");
        else
            printf("speak: wrote %d bytes\n", num);
    }

    return 0;
}
```

Ce face `speak` e să creeze FIFO-ul, apoi să încerce să-l deschidă cu
`open()`. Ce se va întâmpla acum e că apelul `open()` se va *bloca* până
când un alt proces deschide celălalt capăt al pipe-ului pentru citire.
(Există o cale de a ocoli asta, vezi [`O_NDELAY`](#63-o_ndelay-im-unstoppable), mai jos.)
Procesul acela e [`tick.c`](https://beej.us/guide/bgipc/source/examples/tick.c)[^2],
pe care îl vezi aici:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>
#include <fcntl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <unistd.h>

#define FIFO_NAME "american_maid"

int main(void)
{
    char s[300];
    int num, fd;

    mkfifo(FIFO_NAME, 0644);

    printf("waiting for writers...\n");
    fd = open(FIFO_NAME, O_RDONLY);
    printf("got a writer\n");

    do {
        if ((num = read(fd, s, 300)) == -1)
            perror("read");
        else {
            s[num] = '\0';
            printf("tick: read %d bytes: \"%s\"\n", num, s);
        }
    } while (num > 0);

    return 0;
}
```

Ca și `speak.c`, `tick` se va bloca în `open()` dacă nu scrie nimeni în
FIFO. Imediat ce cineva deschide FIFO-ul pentru scriere, `tick` prinde
viață.

Încearcă! Pornește `speak` și se va bloca până pornești `tick` în altă
fereastră. (Invers, dacă pornești `tick`, se va bloca până pornești
`speak` în altă fereastră.) Scrie de zor în fereastra lui `speak` și
`tick` va sorbi tot.

Acum, oprește-l pe `speak`. Uite ce se întâmplă: `read()` din `tick`
returnează 0, adică EOF. Așa poate cititorul să-și dea seama când toți
scriitorii și-au închis conexiunea la FIFO. „Cum?”, întrebi tu, „Pot fi
mai mulți scriitori la același pipe?” Sigur! Poate fi foarte util, să
știi. Poate îți arăt mai încolo în document cum se poate profita de
asta.

Dar deocamdată, hai să încheiem subiectul ăsta văzând ce se întâmplă
când oprești `tick` în timp ce `speak` rulează. „Broken Pipe” (pipe
rupt)! Ce înseamnă asta? Păi, ce s-a întâmplat e că, atunci când toți
cititorii unui FIFO îl închid și scriitorul îl are încă deschis,
scriitorul va primi semnalul SIGPIPE data viitoare când încearcă să
facă `write()`. Handler-ul implicit pentru semnalul ăsta afișează
„Broken Pipe” și iese. Bineînțeles, poți trata situația mai elegant
prinzând SIGPIPE cu apelul `signal()`.

În sfârșit, ce se întâmplă dacă ai mai mulți cititori? Ei bine, se
întâmplă lucruri ciudate. Uneori unul dintre cititori primește tot.
Alteori se alternează între cititori. Și de ce ai vrea mai mulți
cititori, la urma urmei?

## 6.3 `O_NDELAY`! Sunt DE NEOPRIT! {#63-o_ndelay-im-unstoppable}

Mai devreme am spus că poți ocoli blocarea apelului `open()` când nu
există un cititor sau un scriitor pereche. Felul în care faci asta e să
apelezi `open()` cu flag-ul `O_NDELAY` pus în argumentul de mod:

```c
fd = open(FIFO_NAME, O_WRONLY | O_NDELAY);
```

Asta face ca `open()` să returneze `-1` dacă nu există procese care să
aibă fișierul deschis pentru citire.

La fel, poți deschide procesul cititor cu flag-ul `O_NDELAY`, dar asta
are alt efect: toate încercările de a face `read()` din pipe vor
returna pur și simplu `0` octeți citiți dacă nu există date în pipe.
(Adică `read()` nu se mai blochează până apar niște date în pipe.)
Reține că nu mai poți ști dacă `read()` returnează `0` pentru că nu
există date în pipe sau pentru că scriitorul a ieșit. Ăsta e prețul
puterii, dar sfatul meu e să încerci să rămâi la blocare oricând se
poate.

## 6.4 Date amestecate {#64-interleaving-data}

Ce se întâmplă dacă ai mai mulți scriitori care aruncă chestii în pipe
în același timp? Se pot amesteca?

Poate! Depinde câte date torni într-un singur apel `write()`. Cât timp
nu depășești `PIPE_BUF` octeți în `write()`, scrierea va fi atomică[^3].
Și asta e bine!

Totuși, nimic nu obligă apelurile `read()` corespunzătoare să scoată
bucățile de date separat. S-ar putea să se întâmple asta:

```text
write "Foo" 
write "bar" 
```

Iar apoi o citire ne dă:

```text
read "Foobar" 
```

Sau poate citirea e scurtă!

```text
read "Foob" 
read "ar" 
```

Așa că, chiar dacă ai scrieri atomice, o să ai nevoie de ceva structură
în plus la capătul de citire, ca să fii sigur că scoți datele corecte de
cealaltă parte. Uneori asta se face punând lungimea în fața datelor sau
folosind mesaje de lungime fixă.

Dar oricum ar fi, va trebui să te asiguri că ai un mesaj complet, altfel
va trebui să apelezi `read()` din nou până îl ai.

## 6.5 Note de încheiere {#65-concluding-notes}

Faptul că numele pipe-ului stă chiar acolo, pe disc, face totul mai
ușor, nu-i așa? Procese fără nicio legătură între ele pot comunica prin
pipe-uri! (E o abilitate pe care o să ți-o dorești dacă folosești prea
mult pipe-uri obișnuite.) Totuși, ce pot face pipe-urile s-ar putea să
nu fie exact ce îți trebuie în aplicațiile tale. [Cozile de mesaje](svmq.md)
s-ar putea să ți se potrivească mai bine, dacă sistemul tău le are.

[^1]: <https://beej.us/guide/bgipc/source/examples/speak.c>

[^2]: <https://beej.us/guide/bgipc/source/examples/tick.c>

[^3]: POSIX spune că `PIPE_BUF` va avea cel puțin 512 octeți. Asta e,
    deci, zona ta sigură și portabilă.
