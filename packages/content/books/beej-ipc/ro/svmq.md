# 9 Cozi de mesaje System V {#9-system-v-message-queues}

Oamenii care ne-au adus System V au găsit de cuviință să includă niște
bunătăți IPC care au fost implementate pe diverse platforme (inclusiv
Linux, bineînțeles). Documentul ăsta descrie cum se folosesc și ce pot
face Cozile de mesaje System V, care sunt extrem de faine!

Acum, înainte să începem: informațiile astea sunt un pic *depășite*. Mă
rog, de fapt informațiile sunt bune, dar există un [API mai nou pentru
cozi de mesaje POSIX, descris într-un capitol anterior al ghidului](mq.md),
care se potrivește mai bine cu viața modernă. Dar poate ești pe o mașină
mai veche sau ai doar chef de puțină nostalgie. Dacă da, citește mai
departe!

Ca de obicei, vreau să-ți torn în cap o privire de ansamblu înainte să
intrăm în detalii. O coadă de mesaje funcționează cam ca un
[FIFO](fifos.md), dar are câteva funcții în plus. În general, vezi tu,
mesajele sunt scoase din coadă în ordinea în care au fost puse. Totuși,
mai exact, există feluri de a scoate anumite mesaje din coadă înainte să
ajungă în față. E ca și cum ai sări coada. (Apropo, nu încerca să sari
coada când vizitezi parcul de distracții Great America din Silicon
Valley, pentru că poți fi arestat pentru asta. Pe acolo săritul cozii e
luat *foarte* în serios.)

Cât despre folosire, un proces poate crea o coadă de mesaje nouă sau se
poate conecta la una existentă. Așa, prin a doua variantă, două procese
pot schimba informații prin aceeași coadă de mesaje. Bingo!

Încă ceva despre IPC-ul System V: când creezi o coadă de mesaje, ea nu
dispare până n-o distrugi, exact cum fișierele nu dispar până nu le
ștergi explicit. Toate procesele care au folosit-o vreodată pot ieși,
dar coada tot va exista. O practică bună e să folosești comanda `ipcs`
ca să verifici dacă vreuna dintre cozile tale de mesaje nefolosite
plutește pe-acolo. Le poți distruge cu comanda `ipcrm`, ceea ce e de
preferat unei vizite de la administratorul de sistem care să-ți spună
că ai pus mâna pe toate cozile de mesaje disponibile din sistem.

## 9.1 Unde mi-e coada? {#91-wheres-my-queue}

Hai să pornim ceva! În primul rând, vrei să te conectezi la o coadă sau
s-o creezi dacă nu există. Apelul care face asta e apelul de sistem
`msgget()`:

```c
int msgget(key_t key, int msgflg);
```

`msgget()` returnează ID-ul cozii de mesaje dacă reușește, sau `-1` dacă
eșuează (și pune `errno`, bineînțeles).

Argumentele sunt un pic ciudate, dar pot fi înțelese cu puțină
încruntare. Primul, `key`, e un identificator unic în tot sistemul care
descrie coada la care vrei să te conectezi (sau pe care vrei s-o
creezi). Orice alt proces care vrea să se conecteze la coada asta va
trebui să folosească același `key`.

Celălalt argument, `msgflg`, îi spune lui `msgget()` ce să facă cu coada
cu pricina. Ca să creezi o coadă, câmpul ăsta trebuie pus la `IPC_CREAT`
combinat cu OR pe biți cu permisiunile cozii. (Permisiunile cozii sunt
la fel ca permisiunile standard de fișier: cozile preiau user-id-ul și
group-id-ul programului care le-a creat.)

Un exemplu de apel e dat în secțiunea următoare.

## 9.2 „Tu ești Stăpânul Cheilor?” {#92-are-you-the-key-master}

Și ce-i cu prostia asta de `key`? Cum creăm una? Păi, cum tipul `key_t`
e de fapt doar un `long`, poți folosi orice număr vrei. Dar ce faci dacă
scrii numărul direct în cod și alt program, fără nicio legătură cu al
tău, scrie direct în cod același număr, dar vrea altă coadă? Soluția e
să folosești funcția `ftok()`, care generează o cheie din două
argumente:

```c
key_t ftok(const char *`path`, int `id`);
```

Ok, devine ciudat. Practic, `path` trebuie doar să fie calea către un
fișier care identifică în mod unic aplicația; calea către fișierul de
configurare al aplicației e un șir des folosit (care sunt șansele ca două
aplicații să folosească același fișier de configurare?). Celălalt
argument, `id`, e de obicei pus la un char oarecare, ca ‘A’. Funcția
`ftok()` folosește informații despre fișierul numit (cum ar fi numărul
de inode etc.) și `id`-ul ca să genereze un `key` probabil unic pentru
`msgget()`. Programele care vor să folosească aceeași coadă trebuie să
genereze același `key`, deci trebuie să-i dea lui `ftok()` aceiași
parametri.

În sfârșit, e timpul să facem apelul:

```c
#include <sys/msg.h>

key = ftok("/home/beej/somefile", 'b');
msqid = msgget(key, 0666 | IPC_CREAT);
```

În exemplul de mai sus am pus permisiunile cozii la `666` (sau
`rw-rw-rw-`, dacă așa ți se pare mai clar). Iar acum avem `msqid`, pe
care îl vom folosi ca să trimitem și să primim mesaje din coadă.

## 9.3 Trimiterea în coadă {#93-sending-to-the-queue}

Odată ce te-ai conectat la coada de mesaje cu `msgget()`, ești gata să
trimiți și să primești mesaje. Întâi, trimiterea:

Fiecare mesaj e format din două părți, definite în structura-șablon
`struct msgbuf`, așa cum e definită în `sys/msg.h`:

```c
struct msgbuf {
    long mtype;
    char mtext[1];
};
```

Câmpul `mtype` e folosit mai târziu, când scoți mesaje din coadă, și
poate fi pus la orice număr pozitiv. `mtext` sunt datele care vor fi
adăugate în coadă.

„Ce?! Poți pune doar array-uri de un octet într-o coadă de mesaje?!
Inutil!!” Ei bine, nu chiar. Poți folosi orice structură vrei ca să pui
mesaje în coadă, cât timp primul element e un long. De exemplu, am putea
folosi structura asta ca să ținem tot felul de bunătăți:

```c
struct pirate_msgbuf {
    long mtype;  /* must be positive */
    struct pirate_info {
        char name[30];
        char ship_type;
        int notoriety;
        int cruelty;
        int booty_value;
    } info;
};
```

Ok, și cum dăm informațiile astea unei cozi de mesaje? Răspunsul e
simplu, prieteni: folosiți `msgsnd()`:

```c
int msgsnd(int msqid, const void *msgp,
           size_t msgsz, int msgflg);
```

`msqid` e identificatorul cozii de mesaje returnat de `msgget()`.
Pointerul `msgp` e un pointer la datele pe care vrei să le pui în coadă.
`msgsz` e mărimea în octeți a datelor de adăugat în coadă (fără să
numeri mărimea membrului `mtype`). În sfârșit, `msgflg` îți permite să
dai niște parametri opționali de tip flag, pe care deocamdată îi ignorăm
punându-l la `0`.

Cel mai bun mod de a afla mărimea datelor de trimis e să le aranjezi
corect de la început. Primul câmp al `struct`-ului ar trebui să fie un
`long`, cum am văzut. Ca să fii sigur și portabil, ar trebui să existe
un singur câmp în plus. Dacă ai nevoie de mai multe, împachetează-le
într-un `struct`, ca la `struct pirate_msgbuf` de mai sus.

Când vrei să afli mărimea datelor de trimis, ia pur și simplu mărimea
celui de-al doilea câmp:

```c
struct cheese_msgbuf {
    long mtype;
    char name[20];
};

/* calculate the size of the data to send: */

struct cheese_msgbuf mbuf;
int size;

size = sizeof mbuf.name;

/* Or, without a declared variable: */

size = sizeof ((struct cheese_msgbuf*)0)->name;
```

Sau, dacă ai multe câmpuri diferite, pune-le într-un `struct` și
folosește operatorul sizeof pe el. Poate fi foarte comod să faci așa,
pentru că acum substructura poate avea un nume la care să te referi.
Iată o bucată de cod care arată cum una dintre structurile noastre de
pirat e adăugată în coada de mesaje:

```c
#include <sys/msg.h>
#include <stddef.h>

key_t key;
int msqid;
struct pirate_msgbuf pmb = {2, { "L'Olonais", 'S', 80, 10, 12035 } };

key = ftok("/home/beej/somefile", 'b');
msqid = msgget(key, 0666 | IPC_CREAT);

/* stick him on the queue */
/* struct pirate_info is the sub-structure */
msgsnd(msqid, &pmb, sizeof(struct pirate_info), 0);
```

În afară de faptul că trebuie să-ți amintești să verifici erorile la
valorile returnate de toate funcțiile astea, asta e tot. A, da: observă
că mai sus am pus câmpul `mtype` la `2`, la întâmplare. Asta va conta în
secțiunea următoare.

## 9.4 Primirea din coadă {#94-receiving-from-the-queue}

Acum că îl avem pe temutul pirat [Francis
L’Olonais](https://beej.us/pirates/pirate_view.php?file=lolonais.jpg)
blocat în coada noastră de mesaje, cum îl scoatem de acolo? Cum îți
imaginezi, există o pereche a lui `msgsnd()`: e `msgrcv()`. Ce
imaginație.

Un apel `msgrcv()` care ar face asta arată cam așa:

```c
#include <sys/msg.h>
#include <stddef.h>

key_t key;
int msqid;
struct pirate_msgbuf pmb; /* where L'Olonais is to be kept */

key = ftok("/home/beej/somefile", 'b');
msqid = msgget(key, 0666 | IPC_CREAT);

/* get him off the queue! */
msgrcv(msqid, &pmb, sizeof(struct pirate_info), 2, 0);
```

E ceva nou de observat în apelul `msgrcv()`: `2`-ul! Ce înseamnă? Iată
sinopsisul apelului:

```c
int msgrcv(int msqid, void *msgp, size_t msgsz, long msgtyp, int msgflg);
```

`2`-ul pe care l-am dat în apel e `msgtyp`-ul cerut. Amintește-ți că am
pus `mtype` la `2`, la întâmplare, în secțiunea despre `msgsnd()` a
documentului, așa că acela va fi mesajul scos din coadă.

De fapt, comportamentul lui `msgrcv()` poate fi schimbat radical
alegând un `msgtyp` pozitiv, negativ sau zero:

| `msgtyp` | Efectul asupra lui `msgrcv()` |
| :---: | --- |
| Zero | Scoate următorul mesaj din coadă, indiferent de `mtype`-ul lui. |
| Pozitiv | Ia următorul mesaj cu un `mtype` *egal cu* `msgtyp`-ul dat. |
| Negativ | Scoate primul mesaj din coadă al cărui câmp `mtype` e mai mic sau egal cu valoarea absolută a argumentului `msgtyp`. |

Deci, de multe ori o să vrei pur și simplu următorul mesaj din coadă,
indiferent ce `mtype` are. Pentru asta, ai pune parametrul `msgtyp` la
`0`.

## 9.5 Distrugerea unei cozi de mesaje {#95-destroying-a-message-queue}

Vine o vreme când trebuie să distrugi o coadă de mesaje. Cum am zis mai
devreme, ele rămân pe-acolo până le ștergi explicit; e important să faci
asta, ca să nu irosești resursele sistemului. Ok, deci ai folosit coada
asta de mesaje toată ziua și s-a învechit. Vrei s-o faci praf. Sunt două
feluri:

1.  Folosește comanda Unix `ipcs` ca să obții o listă cu cozile de
    mesaje definite, apoi folosește comanda `ipcrm` ca să ștergi coada.

2.  Scrie un program care s-o facă pentru tine.

De multe ori a doua variantă e cea mai potrivită, pentru că s-ar putea
să vrei ca programul tău să curețe coada la un moment dat. Pentru asta
trebuie să-ți prezint încă o funcție: `msgctl()`.

Sinopsisul lui `msgctl()` e:

```c
int msgctl(int msqid, int cmd,
           struct msqid_ds *buf);
```

Bineînțeles, `msqid` e identificatorul cozii obținut de la `msgget()`.
Argumentul important e `cmd`, care îi spune lui `msgctl()` cum să se
poarte. Poate fi tot felul de lucruri, dar noi o să vorbim doar despre
`IPC_RMID`, care se folosește ca să ștergi coada de mesaje. Argumentul
`buf` poate fi pus la `NULL` pentru `IPC_RMID`.

Să zicem că avem coada pe care am creat-o mai sus ca să țină pirații.
Poți distruge coada aia cu apelul următor:

```c
#include <sys/msg.h>
.
.
msgctl(msqid, IPC_RMID, NULL);
```

Și coada de mesaje nu mai e. (Bineînțeles, verificarea erorilor la
valorile returnate e mereu potrivită!)

## 9.6 Programe de exemplu, vrea cineva? {#96-sample-programs-anyone}

Ca să fie totul complet, o să pun o pereche de programe care comunică
prin cozi de mesaje. Primul, `kirk.c`, adaugă mesaje în coada de mesaje,
iar `spock.c` le scoate.

Iată sursa pentru [`kirk.c`](https://beej.us/guide/bgipc/source/examples/kirk.c)[^1]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>
#include <sys/types.h>
#include <sys/ipc.h>
#include <sys/msg.h>

struct my_msgbuf {
    long mtype;
    char mtext[200];
};

int main(void)
{
    struct my_msgbuf buf;
    int msqid;
    key_t key;

    if ((key = ftok("kirk.c", 'B')) == -1) {
        perror("ftok");
        exit(1);
    }

    if ((msqid = msgget(key, 0644 | IPC_CREAT)) == -1) {
        perror("msgget");
        exit(1);
    }
    
    printf("Enter lines of text, ^D to quit:\n");

    buf.mtype = 1; /* we don't really care in this case */

    while(fgets(buf.mtext, sizeof buf.mtext, stdin) != NULL) {
        int len = strlen(buf.mtext);

        /* ditch newline at end, if it exists */
        if (buf.mtext[len-1] == '\n') buf.mtext[len-1] = '\0';

        if (msgsnd(msqid, &buf, len, 0) == -1)
            perror("msgsnd");
    }

    if (msgctl(msqid, IPC_RMID, NULL) == -1) {
        perror("msgctl");
        exit(1);
    }

    return 0;
}
```

`kirk` funcționează așa: te lasă să introduci linii de text. Fiecare
linie e împachetată într-un mesaj și adăugată în coada de mesaje. Coada
de mesaje e apoi citită de `spock`.

Iată sursa pentru [`spock.c`](https://beej.us/guide/bgipc/source/examples/spock.c)[^2]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <sys/types.h>
#include <sys/ipc.h>
#include <sys/msg.h>

struct my_msgbuf {
    long mtype;
    char mtext[200];
};

int main(void)
{
    struct my_msgbuf buf;
    int msqid;
    key_t key;

    if ((key = ftok("kirk.c", 'B')) == -1) {  /* same key as kirk.c */
        perror("ftok");
        exit(1);
    }

    if ((msqid = msgget(key, 0644)) == -1) { /* connect to the queue */
        perror("msgget");
        exit(1);
    }
    
    printf("spock: ready to receive messages, captain.\n");

    for(;;) { /* Spock never quits! */
        if (msgrcv(msqid, &buf, sizeof buf.mtext, 0, 0) == -1) {
            perror("msgrcv");
            exit(1);
        }
        printf("spock: \"%s\"\n", buf.mtext);
    }

    return 0;
}
```

Observă că `spock`, în apelul `msgget()`, nu include opțiunea
`IPC_CREAT`. L-am lăsat pe `kirk` să creeze coada de mesaje, iar `spock`
va returna o eroare dacă el n-a făcut-o.

Observă ce se întâmplă când le rulezi pe amândouă în ferestre separate
și îl omori pe unul sau pe celălalt. Încearcă și să rulezi două copii
ale lui `kirk` sau două copii ale lui `spock`, ca să-ți faci o idee ce
se întâmplă când ai doi cititori sau doi scriitori. O altă demonstrație
interesantă e să rulezi `kirk`, să introduci o grămadă de mesaje, apoi
să rulezi `spock` și să-l vezi scoțând toate mesajele dintr-o
lovitură. Doar jucându-te cu programele astea de jucărie o să înțelegi
ce se întâmplă de fapt.

## 9.7 Rezumat {#97-summary}

Cozile de mesaje au mai mult de oferit decât poate prezenta tutorialul
ăsta scurt. Neapărat uită-te în paginile de manual ca să vezi ce
altceva mai poți face, mai ales în zona lui `msgctl()`. De asemenea,
există mai multe opțiuni pe care le poți da altor funcții ca să
controlezi cum se descurcă `msgsnd()` și `msgrcv()` când coada e plină,
respectiv goală.

[^1]: <https://beej.us/guide/bgipc/source/examples/kirk.c>

[^2]: <https://beej.us/guide/bgipc/source/examples/spock.c>
