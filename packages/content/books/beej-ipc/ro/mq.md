# 8 Cozi de mesaje POSIX {#8-posix-message-queues}

Pe vremuri aveam doar [cozi de mesaje System V](svmq.md), dar oamenii
de treabă de la [POSIX](https://en.wikipedia.org/wiki/POSIX)[^1] au standardizat
oarecum chestiile astea, ca să le putem folosi mai portabil.

Și iată-ne azi, în glorioasul an %YEAR%, și în curând vom vedea puterea
distructivă a acestei stații de luptă complet operaționale. \[*Sunete de
respirație de Darth Vadar*\].

Scuze. M-am cam lăsat dus de val. Ce făceam?

## 8.1 Ce e o coadă de mesaje? {#81-what-is-a-message-queue}

În general, am vrea să putem trimite *mesaje* (bucăți oarecare de
octeți) într-un *ceva*, iar apoi alte procese să primească mesajele
astea.

Și poate am vrea ca ele să vină într-o anumită ordine, de exemplu
*primul intrat, primul ieșit* (first-in-first-out), ca acele FIFO-uri
despre care am vorbit deja.

Din fericire, o coadă e o structură de date FIFO și, tot din fericire,
avem un mesaj pe care vrem să-l trimitem. Mesaj. Coadă. Coadă de mesaje!

Așa că vom avea unul (sau mai mulți) *expeditori* care toarnă mesaje în
coadă la un capăt și unul (sau mai mulți) *destinatari* care citesc
mesajele din coadă la celălalt capăt.

## 8.2 De ce asta? {#82-why-this}

Avem aici câteva avantaje față de un FIFO simplu. Unul e că mesajele nu
vor fi tăiate (amestecate) dacă mulți expeditori încearcă să trimită în
același timp. (Lucru care s-ar putea întâmpla într-un FIFO, cu mesaje
mai mari.)

Altul e că putem da mesajelor un *nivel de prioritate*, ca să controlăm
ordinea în care sunt livrate.

În sfârșit, ca la FIFO-uri, la cozile astea te poți alătura sau le poți
părăsi oricând. Procesele noi trebuie doar să deschidă coada după un
nume bine cunoscut, stabilit dinainte. Mai multe despre asta în curând.

## 8.3 Prioritatea {#83-priority}

De fiecare dată când trimiți un mesaj într-o coadă, îi atașezi o
*prioritate* care arată (vag) cât de repede ar trebui livrat.
Prioritatea e doar un întreg fără semn, unde `0` e cea mai mică
prioritate, iar un întreg mai mare, dat de `MQ_PRIO_MAX`, e cea mai mare.

Specificația nu spune clar care e nivelul maxim, în afară de valoarea
macro-ului ăstuia, care depinde de sistem. Pagina de manual (man page)
din Linux sugerează să ții nivelurile de prioritate între 0 și 31,
inclusiv, ca să rămâi cât mai portabil.

Și dacă chiar ai nevoie de mai mult de 32 de niveluri de prioritate…
sincer, ce construiești acolo?

*Oricum*, când primești un mesaj, îl vei primi pe cel trimis cu cea mai
mare prioritate (chiar dacă a fost trimis mai târziu decât altele cu
prioritate mai mică). Dacă e egalitate la cea mai mare prioritate,
mesajele se luptă pe viață și pe moarte.

Nu, nu e corect. Dacă e egalitate la prioritate, mesajele la egalitate
sunt scoase din coadă în ordinea în care au fost trimise (FIFO).

## 8.4 Cum identifici o coadă {#84-identifying-a-queue}

Cozile de mesaje sunt identificate printr-un *nume*, care e un șir ce ar
trebui să înceapă cu un slash (`/`) și să nu mai conțină niciun alt
slash. (Lucrurile devin toate „definite de implementare” dacă încalci
regulile astea.)

Deci, de exemplu, iată un nume de coadă: `/waco_kid`. Foarte palpitant.
Toate programele care vor să folosească coada aia ar trebui să știe
numele dinainte, ca s-o poată deschide.

## 8.5 Abordarea generală {#85-general-approach}

### 8.5.1 Deschide coada {#851-open-the-queue}

Și expeditorul, și destinatarul trebuie să facă același lucru de la
început: să deschidă coada de mesaje (să se conecteze la ea). Asta se
face cu apelul de sistem `mq_open()`. (Și aici o să vezi și header-ul
`mqueue.h`, de care ai nevoie pentru toate astea.)

Tot cu apelul ăsta se și creează coada. Dacă nu există încă și îi dai lui
`mq_open()` flag-urile și argumentele potrivite, coada va fi creată
atunci.

Merită spus acum că, odată creată, coada nu dispare până nu-ți arunci
calculatorul sau până nu faci *unlink* la coadă, oricare
vine primul. Mai multe despre unlink mai încolo.

Hai să vedem apelul ăsta de sistem!

```c
#include <mqueue.h>
#include <fcntl.h>  // For the O_ flags

mqd_t mq_open(const char *name, int oflag, ...);
```

Deci îi dai numele ca prim argument, de exemplu `/waco_kid`, apoi îi
dai niște flag-uri în `oflag`. Și, în funcție de flag-uri, poate îi mai
dai și alte lucruri prin punctele alea înfricoșătoare de la sfârșit.

Flag-urile se combină cu OR pe biți. Întâi, trebuie să spui dacă vrei
s-o deschizi pentru citire (primire), scriere (trimitere) sau amândouă.
Apoi, îi poți spune dacă vrei să creeze coada când nu există. Și îi poți
spune dacă coada ar trebui să fie *blocantă* sau nu. Mai multe despre
asta mai încolo.

| Flag | Descriere |
| --- | --- |
| `O_RDONLY` | Deschide doar pentru primire |
| `O_WRONLY` | Deschide doar pentru trimitere |
| `O_RDWR` | Deschide și pentru primire, și pentru trimitere |
| `O_CREAT` | Creează coada dacă nu există |
| `O_NONBLOCK` | Creează o coadă neblocantă |

De exemplu:

```c
mqd_t mq = mq_open("/waco_kid", O_RDONLY);
```

Dar aici ajungem la punctele alea! Dacă dăm `O_CREAT`, putem face mai
multe lucruri!

Mai exact, putem stabili permisiunile (cine are voie să se conecteze la
ea), pe care le dăm exact ca orice alte permisiuni standard de fișier
Unix. În exemplul de mai jos folosim permisiunile `0644`, adică
`rw-r--r--`. Iar apoi pun un `NULL` ca al patrulea argument; o să vedem
în curând ce înseamnă asta.

```c
mqd_t mqdes = mq_open("/waco_kid", O_RDONLY | O_CREAT, 0644, NULL);
```

Așa cum e, asta va crea o coadă de mesaje! Și o face cu un număr maxim
de mesaje și o mărime maximă de mesaj implicite.

Și dacă vrei altceva decât valorile implicite? Poți folosi al patrulea
argument ca să le dai printr-un `struct mq_attr`.

Iată câmpurile care contează la crearea cozii:

```c
struct mq_attr {
    long mq_maxmsg;    // Max message count
    long mq_msgsize;   // Max message size
}
```

Poți controla câte mesaje pot fi în coadă odată cu `mq_maxmsg`. Nu există
un maxim clar pentru asta în specificație, dar cel mai mare număr pe
care îl pot da pe mașina mea cu Linux e 10. Pare cam puțin, dar trebuie
să-ți imaginezi că kernel-ul ține pur și simplu toate mesajele astea
până le primește cineva, și nu vrea să-ți ocupe toată memoria cu asta.
Dacă lucrurile merg ca pe roate, alte procese ar trebui să consume
mesajele la fel de repede cum le produci tu.

> Și, cum știm cu toții, *totul merge **mereu** ca pe roate!*

În plus, fiecare mesaj nu poate fi mai mare decât `mq_msqsize`. Din nou,
nu există un maxim definit, dar pe mașina mea cu Linux e 8 KB.

> **Le poți afla singur** pe Linux, uitându-te în câteva fișiere din
> `/proc`
>
> ```text
> cat /proc/sys/fs/mqueue/msgsize_max   # max mq_msgsize
> cat /proc/sys/fs/mqueue/msg_max       # max mq_maxmsg
> cat /proc/sys/fs/mqueue/queues_max    # max queues
> ```

O să vedem mai încolo ce altceva mai putem face cu un `struct mq_attr`,
inclusiv să vedem câte mesaje sunt în coadă.

### 8.5.2 Trimite lucruri în coadă {#852-send-things-to-the-queue}

OK! Acum că avem coada deschisă și creată, putem trimite chestii în ea!

```c
#include <mqueue.h>

int mq_send(mqd_t mqdes, const char *msg_ptr,
            size_t msg_len, unsigned int msg_prio);
```

Asta trimite mesajul spre care arată `msg_ptr` (lung de `msg_len`
octeți) în coada cu identificatorul primit de la `mq_open()`. Și îl
trimite cu prioritatea `msg_prio`.

Asta e tot. Iată un exemplu fără verificarea erorilor:

```c
mqd_t mqdes = mq_open("/waco_kid", O_RDONLY | O_CREAT, 0644, NULL);

mq_send(mqdes, "Play chess", 10, 0);
```

Dacă trimiți când coada e plină, apelul se va bloca până când cineva
scoate un mesaj din coadă și face loc.

### 8.5.3 Primește lucruri din coadă {#853-receive-things-from-the-queue}

Fața cealaltă a monedei e primirea. Cam aceeași poveste.

```c
#include <mqueue.h>

ssize_t mq_receive(mqd_t mqdes, char msg_ptr[msg_len],
                   size_t msg_len, unsigned int *msg_prio);
```

Asta primește un mesaj din coada identificată prin `mqdes`. Pune mesajul
în `msg_ptr`, care ar face bine să fie un buffer de cel puțin `msg_len`
octeți, că altfel... Ah, și `msg_len` ar face bine să fie cel puțin cât
mărimea maximă a unui mesaj (pe care o poți da, dacă vrei, la
`mq_open()`), că altfel, din nou...

În sfârșit, dacă te interesează prioritatea mesajului, poți da în
`msg_prio` un pointer la un `unsigned int` în care s-o pună. Sau poți da
`NULL` pentru argumentul ăsta, dacă nu-ți pasă.

```c
mqd_t mqdes = mq_open("/waco_kid", O_RDONLY);

char msg[8192];
ssize_t recv_len;
unsigned int msg_prio;

recv_len = mq_receive(mqdes, msg, sizeof msg, &msg_prio);

// Print it to stdout
write(1, msg, recv_len);
```

Din nou, ar trebui să verifici erorile la astea.

### 8.5.4 Închide coada {#854-close-the-queue}

Când ai terminat cu coada *într-un anumit proces*, o poți închide.
(Coada va continua să existe până îi faci unlink.)

```c
#include <mqueue.h>

int mq_close(mqd_t mqdes);
```

Destul de simplu. Iată un exemplu, ca să fie complet:

```c
mqd_t mqdes = mq_open("/waco_kid", O_RDONLY);

// ...
// Do queue things for a while until we're done.
// ...

mq_close(mqdes);
```

## 8.6 Exemplu de expeditor {#86-example-sender}

Hai să facem un exemplu complet. Codul ăsta îți va cere o prioritate și
un mesaj, separate de un spațiu, de exemplu `5 Hello`. Introdu o linie
goală ca să ieși.

Iar el va trimite în coadă șirul terminat cu null.

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <fcntl.h>
#include <mqueue.h>

/**
 * Input a priority and message from the keyboard.
 *
 * Really fragile--for demo purposes only.
 */
int input(char *buf, size_t bufsize, unsigned int *msg_prio)
{
    printf("Priority and message (e.g. 2 hi): ");
    fflush(stdout);
    fgets(buf, bufsize - 1, stdin);
    buf[bufsize - 1] = '\0';

    char *token = strtok(buf, " \n");

    if (token == NULL)
        return 0;
    
    *msg_prio = atoi(token);  // Get priority

    token = strtok(NULL, "\n");
    int msg_len = strlen(token) + 1;

    memmove(buf, token, msg_len);

    return msg_len;
}

int main(void)
{
    char msg[128];

    struct mq_attr attr = {
        .mq_maxmsg = 3,
        .mq_msgsize = 256
    };

    mqd_t mqdes = mq_open("/mq_test", O_WRONLY | O_CREAT, 0644,
                          &attr);

    for (;;) {
        unsigned int msg_prio;

        int msg_len = input(msg, sizeof msg, &msg_prio);

        if (msg_len == 0)
            break;

        printf("sending \"%s\" (%d bytes) at priority %u\n", msg,
               msg_len, msg_prio);

        if (mq_send(mqdes, msg, msg_len, msg_prio) == -1) {
            perror("mq_send");
        }
    }

    mq_close(mqdes);
}
```

Rulează-l și trimite niște chestii. Observă că numărul maxim de mesaje
din coadă la un moment dat e pus la `3`, așa că, atunci când încerci să
trimiți al patrulea lucru, se va bloca până pornești un destinatar.

```text
$ ./mq_sender
  Priority and message (e.g. 2 hi): 1 hello
  sending "hello" (6 bytes) at priority 1
  Priority and message (e.g. 2 hi): 2 and this
  sending "and this" (9 bytes) at priority 2
  Priority and message (e.g. 2 hi): 0 low priority
  sending "low priority" (13 bytes) at priority 0
  Priority and message (e.g. 2 hi): 2 a fourth message
  sending "a fourth message" (17 bytes) at priority 2
```

Și aici m-am blocat. Lasă-l să stea așa deocamdată și hai să pornim un
destinatar în alt terminal.

## 8.7 Exemplu de destinatar {#87-example-receiver}

Iată un destinatar de mesaje.

```c
#include <fcntl.h>
#include <sys/stat.h>
#include <mqueue.h>
#include <string.h>
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    mqd_t mqdes = mq_open("/mq_test", O_RDONLY);

    char msg[128];
    char msg_len = sizeof msg;
    unsigned int msg_prio;
    ssize_t bytes_received;

    for (;;) {
        bytes_received = mq_receive(mqdes, msg, msg_len,
                                    &msg_prio);

        if (bytes_received == -1) {
            perror("mq_receive");
            return 1;
        }

        printf("received \"%s\" (%zd bytes) at priority %u\n", msg,
               bytes_received, msg_prio);
    }

    mq_close(mqdes);
}
```

Presupunând că expeditorul de mai sus încă rulează într-o fereastră și
tocmai l-ai pornit pe ăsta în altă fereastră, vei vedea imediat două
lucruri.

Unul e că destinatarul va înghiți și va afișa toate mesajele din coadă.
Celălalt e că expeditorul se va debloca imediat și îți va da ocazia să
scrii alt mesaj.

Destinatarul ar trebui să afișeze asta:

```text
$ ./mq_receiver
  received "and this" (9 bytes) at priority 2
  received "a fourth message" (17 bytes) at priority 2
  received "hello" (6 bytes) at priority 1
  received "low priority" (13 bytes) at priority 0
```

Observă ordinea! Al patrulea mesaj pe care l-am trimis a ajuns de fapt
al doilea. De ce? Pentru că are prioritatea 2, așa că e primit înaintea
oricărui mesaj cu prioritate mai mică, chiar dacă mesajele alea cu
prioritate mai mică au fost trimise mai devreme. A sărit coada!

Iar din punctul ăsta, dacă scrii lucruri în expeditor, ar trebui să
ajungă imediat la destinatar.

## 8.8 Mai multe procese {#88-multiple-processes}

Dacă ai mai mulți expeditori, toți vor încerca să arunce mesaje în
aceeași coadă, cum ți-ar spune și instinctul. Nicio problemă.

Dacă ai mai mulți destinatari, de fapt nu sunt sigur ce spune
specificația despre asta. Dar când îl rulez pe Linux, se pare că
destinatarii primesc mesajele pe rând.

Și e un comportament cu sens. Poate ai un proces care creează joburi și
le pune în coadă, și mai multe procese care rulează joburi și care toate
iau din coadă următorul lucru de făcut.

Încearcă! Deschide încă o fereastră, pornește un al doilea destinatar și
vezi unde ajung mesajele de la expeditor.

## 8.9 Unlink (ștergerea) cozii {#89-unlinking-deleting-the-queue}

Dacă toate programele fac `mq_close()` pe coadă, dispare? ***Nu***, nu
dispare. Rămâne pe-acolo. Și dacă are lucruri în ea, rămân și ele.

Trebuie să faci *unlink* la coadă, ceea ce seamănă oarecum cu ștergerea
unui fișier.

```c
#include <mqueue.h>

int mq_unlink(const char *name);
```

Îi dai doar același nume cu care ai creat-o:

```c
mq_unlink("/waco_kid");
```

Și asta e tot.

Cam așa. Sunt niște detalii drăcești. Dacă faci unlink la coadă, ea
continuă de fapt să existe până când toți cei care o folosesc au ieșit
sau i-au făcut `mq_close()`.

Așa că, dacă *toată lumea* a închis-o **și** îi faci unlink, atunci a
dispărut.

De asemenea, dacă îi faci unlink, dar o ții deschisă, alt proces poate
crea o coadă diferită cu același nume pe care l-ai folosit tu.

> Exact așa funcționează, de fapt, și ștergerea fișierelor (care
> folosește apelul de sistem `unlink()`). Poți face unlink la un fișier
> și să-l ții deschis; fișierul nu e scos efectiv de pe disc până nu i
> s-a făcut unlink **și** toate procesele l-au închis.

Iată un exemplu care face unlink la coada de mesaje din exemplele de
mai sus. Dacă nu-l rulezi, coada va rămâne până repornești calculatorul.

```c
#include <stdio.h>
#include <mqueue.h>

int main(void)
{
    if (mq_unlink("/mq_test") == -1) {
        perror("/mq_test");
        return 1;
    }
}
```

## 8.10 Metadatele cozii {#810-queue-metadata}

Te poți uita la atributele cozii, câteva dintre ele fiind poate puse de
tine în apelul `mq_open()`.

Apelurile astea folosesc vechiul nostru prieten `struct mq_attr` ca să
țină informațiile.

```c
struct mq_attr {
    long mq_flags;     // O_NONBLOCK?
    long mq_maxmsg;    // Max message count
    long mq_msgsize;   // Max message size
    long mq_curmsgs;   // How many messages in queue
};
```

Poți vedea dacă coada a fost creată neblocantă uitându-te la `mq_flags`.
Dacă faci AND pe biți între el și `O_NONBLOCK` și obții ceva diferit de
zero, e neblocantă. Non, non, non (de la non-blocking).

Și, evident, poți vedea cât de plină e coada uitându-te la `mq_curmsgs`.

Poți și să pui atributele, dar singurul pe care ai voie să-l pui e
`mq_flags`. Deci așa poți schimba o coadă din blocantă în neblocantă
sau invers. Toate celelalte câmpuri sunt ignorate când pui atributele.

Iată getter-ul și setter-ul:

```c
#include <mqueue.h>

int mq_getattr(mqd_t mqdes, struct mq_attr *attr);

int mq_setattr(mqd_t mqdes, const struct mq_attr *newattr,
               struct mq_attr *oldattr);
```

Setter-ul îți dă înapoi și atributele de dinainte în `oldattr`, dacă nu
e `NULL`.

Iată un exemplu care se uită câte mesaje sunt în coadă și apoi o face
neblocantă.

```c
struct mq_attr attr;

mq_getattr(mqdes, &attr);

printf("Currently in queue: %ld\n", attr.mq_curmsgs);

attr.mq_flags |= O_NONBLOCK;
mq_setattr(mqdes, &attr, NULL);
```

## 8.11 Timpul a expirat! {#811-time-out}

N-o să intru prea mult în detalii aici, dar la apelurile astea care se
blochează am putea vrea, de fapt, să așteptăm doar un anumit timp înainte
să renunțăm.

Poți folosi apelurile `mq_timedsend()` și `my_timedreceive()`, care
funcționează exact ca `mq_send()` și `mq_receive()`, doar că au la
sfârșit un `struct timespec` prin care poți da un timeout.

Dacă expiră timpul, apelul returnează `-1` și `errno` e pus la
`ETIMEDOUT`.

Ca să-ți reamintesc repede, `struct timespec` are două câmpuri:

- `tv_sec` numărul de secunde, plus…
- `tv_nsec` numărul de nanosecunde

Într-o secundă sunt 1.000.000.000 (un miliard) de nanosecunde, așa că
câmpul `tv_nsec` merge de la `0` la `999999999`.

Iată un `struct timespec` care îți dă un timeout de 3,75 secunde:

```c
struct timespec timelimit = {
    .tv_sec = 3,
    .tv_nsec = 750000000
}
```

## 8.12 Blocant și neblocant {#812-blocking-and-non-blocking}

În general, dacă încerci să trimiți un mesaj într-o coadă plină, apelul
`mq_send()` se va bloca.

Și dacă încerci să primești cu `mq_receive()` dintr-o coadă goală,
apelul se va bloca.

Dacă nu vrei asta, poți face coada neblocantă. Faci asta fie dându-i lui
`mq_open()` flag-ul `O_NONBLOCK`, fie punându-l ulterior cu
`mq_setattr()`.

Dacă faci coada neblocantă, toate apelurile care *s-ar* bloca în mod
normal vor returna `-1`, iar `errno` va fi pus la `EWOULDBLOCK`.

[^1]: <https://en.wikipedia.org/wiki/POSIX>
