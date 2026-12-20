# 5 Pipe-uri {#5-pipes}

Nu există formă de IPC mai simplă decât pipe-urile. Implementate pe
toate variantele de Unix, `pipe()` și [`fork()`](fork.md) stau în
spatele lui „`|`” din „`ls | more`”. Sunt doar puțin utile pentru
chestii mișto, dar sunt un mod bun de a învăța metodele de bază de IPC.

Pentru că sunt atât de foarte, foarte ușoare, n-o să pierd mult timp cu
ele. O să avem doar niște exemple și alte chestii.

## 5.1 „Pipe-urile astea sunt curate!” {#51-these-pipes-are-clean}

Stai! Nu așa repede. Poate ar trebui să definesc aici ce e un „file
descriptor”. Hai să-ți spun așa: știi de „`FILE*`” din `stdio.h`, nu?
Știi că ai toate funcțiile alea drăguțe, ca `fopen()`, `fclose()`,
`fwrite()` și așa mai departe? Ei bine, alea sunt de fapt funcții de
nivel înalt, implementate cu ajutorul *file descriptorilor*, care
folosesc apeluri de sistem ca `open()`, `creat()`, `close()` și
`write()`. File descriptorii sunt pur și simplu `ints`, analogi cu
`FILE*`-urile din `stdio.h`.

De exemplu, `stdin` e file descriptorul „0”, `stdout` e „1”, iar
`stderr` e „2”. La fel, orice fișier pe care îl deschizi cu `fopen()`
primește propriul file descriptor, deși detaliul ăsta îți e ascuns.
(File descriptorul ăsta poate fi aflat din `FILE*` folosind macro-ul
`fileno()` din `stdio.h`.)

![Cum e organizat un pipe.](pictures/pipe1.svg "Cum e organizat un pipe.")

Pe scurt, un apel al funcției `pipe()` returnează o pereche de file
descriptori. Unul dintre descriptori e legat la capătul de scriere al
pipe-ului, iar celălalt la capătul de citire. În pipe poți scrie orice,
iar la celălalt capăt citești în ordinea în care a intrat. Pe multe
sisteme, pipe-urile se umplu după ce scrii în ele cam 10K fără să citești
nimic din ele.

Ca [exemplu inutil](https://beej.us/guide/bgipc/source/examples/pipe1.c)[^1], programul următor creează un pipe,
scrie în el și citește din el.

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <unistd.h>

int main(void)
{
    int pfds[2];
    char buf[30];

    if (pipe(pfds) == -1) {
        perror("pipe");
        exit(1);
    }

    printf("writing to file descriptor #%d\n", pfds[1]);
    write(pfds[1], "test", 5);
    printf("reading from file descriptor #%d\n", pfds[0]);
    read(pfds[0], buf, 5);
    printf("read \"%s\"\n", buf);

    return 0;
}
```

Cum vezi, `pipe()` primește ca argument un array de doi `int`. Dacă nu
apar erori, leagă doi file descriptori și îi returnează în array. Primul
element al array-ului e capătul de citire al pipe-ului, al doilea e
capătul de scriere.

## 5.2 `fork()` și `pipe()`: tu ai puterea! {#52-fork-and-pipeyou-have-the-power}

Din exemplul de mai sus, e destul de greu de văzut la ce ar putea fi
utile astea. Ei bine, pentru că ăsta e un document despre IPC, hai să
punem și un `fork()` în amestec și să vedem ce se întâmplă. Prefă-te că
ești un agent federal de top, însărcinat să facă un proces copil să-i
trimită părintelui cuvântul „test”. Nu foarte spectaculos, dar nimeni
n-a zis vreodată că informatica o să fie ca în Dosarele X (X-Files),
Mulder.

Mai întâi, o să-l punem pe părinte să facă un pipe. Apoi, o să facem
`fork()`. Acum, pagina de manual a lui `fork()` ne spune că procesul copil o
să primească o copie a tuturor file descriptorilor părintelui, inclusiv
o copie a file descriptorilor pipe-ului. *Alors*, copilul o să poată
trimite chestii la capătul de scriere al pipe-ului, iar părintele o să
le ia de la capătul de citire. [Așa](https://beej.us/guide/bgipc/source/examples/pipe2.c)[^2]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <sys/types.h>
#include <unistd.h>

int main(void)
{
    int pfds[2];
    char buf[30];

    pipe(pfds);

    if (!fork()) {
        printf(" CHILD: writing to the pipe\n");
        write(pfds[1], "test", 5);
        printf(" CHILD: exiting\n");
        exit(0);
    } else {
        printf("PARENT: reading from pipe\n");
        read(pfds[0], buf, 5);
        printf("PARENT: read \"%s\"\n", buf);
        wait(NULL);
    }

    return 0;
}
```

Te rog să ții minte că programele tale ar trebui să aibă mult mai multă
verificare a erorilor decât au ale mele. Eu o las uneori deoparte ca
lucrurile să rămână clare.

Oricum, exemplul ăsta e exact ca cel de dinainte, doar că acum facem
`fork()` la un proces nou și îl punem să scrie în pipe, în timp ce
părintele citește din el. Output-ul o să fie ceva asemănător cu ce
urmează:

```text
PARENT: reading from pipe
 CHILD: writing to the pipe
 CHILD: exiting
PARENT: read "test"
```

În cazul ăsta, părintele a încercat să citească din pipe înainte ca
procesul copil să scrie în el. Când se întâmplă asta, se spune că
părintele *se blochează*, sau doarme, până când sosesc date de citit.
Se pare că părintele a încercat să citească, a adormit, copilul a scris
și a ieșit, iar părintele s-a trezit și a citit datele.

Ura!! Tocmai ai făcut puțină comunicare între procese! A fost îngrozitor
de simplu, nu? Pun pariu că încă te gândești că `pipe()` nu prea are
multe utilizări și, ei bine, probabil ai dreptate. Celelalte forme de
IPC sunt în general mai utile și adesea mai exotice.

## 5.3 În căutarea pipe-ului așa cum îl știm {#53-the-search-for-pipe-as-we-know-it}

Ca să te fac să crezi că pipe-urile sunt de fapt niște bestii
rezonabile, o să-ți dau un exemplu de folosire a lui `pipe()` într-o
situație mai cunoscută. Provocarea: implementează „`ls | wc -l`” în C.

Pentru asta trebuie să folosești încă două funcții de care poate n-ai
auzit niciodată: `exec()` și `dup()`. Familia de funcții `exec()`
înlocuiește procesul care rulează acum cu cel care e dat lui `exec()`.
E funcția pe care o s-o folosim ca să rulăm `ls` și `wc -l`. `dup()`
primește un file descriptor deschis și face o clonă (un duplicat) a lui.
Așa o să legăm ieșirea standard a lui `ls` la intrarea standard a lui
`wc`. Vezi tu, stdout-ul lui `ls` curge în pipe, iar stdin-ul lui `wc`
vine din pipe. Pipe-ul se potrivește fix acolo, la mijloc!

Oricum, [uite codul](https://beej.us/guide/bgipc/source/examples/pipe3.c)[^3]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main(void)
{
    int pfds[2];

    pipe(pfds);

    if (!fork()) {
        close(1);       /* close normal stdout */
        dup(pfds[1]);   /* make stdout same as pfds[1] */
        close(pfds[0]); /* we don't need this */
        execlp("ls", "ls", NULL);
    } else {
        close(0);       /* close normal stdin */
        dup(pfds[0]);   /* make stdin same as pfds[0] */
        close(pfds[1]); /* we don't need this */
        execlp("wc", "wc", "-l", NULL);
    }

    return 0;
}
```

O să mai fac o notă despre combinația `close()`/`dup()`, pentru că e
destul de ciudată. `close(1)` eliberează file descriptorul 1 (ieșirea
standard). `dup(pfds[1])` face o copie a capătului de scriere al
pipe-ului în primul file descriptor liber, care e „1”, pentru că tocmai
l-am închis. Așa, orice scrie `ls` la ieșirea standard (file
descriptorul 1) o să ajungă în schimb în `pfds[1]` (capătul de scriere
al pipe-ului). Bucata de cod pentru `wc` funcționează la fel, doar
invers.

## 5.4 Rezumat {#54-summary}

Nu sunt prea multe de rezumat la un subiect atât de simplu. De fapt, nu
e aproape deloc nimic. Probabil cea mai bună folosire a pipe-urilor e
cea cu care ești cel mai obișnuit: trimiterea ieșirii standard a unei
comenzi către intrarea standard a alteia. Pentru alte utilizări, e
destul de limitat și de multe ori există alte tehnici de IPC care merg
mai bine.

[^1]: <https://beej.us/guide/bgipc/source/examples/pipe1.c>

[^2]: <https://beej.us/guide/bgipc/source/examples/pipe2.c>

[^3]: <https://beej.us/guide/bgipc/source/examples/pipe3.c>
