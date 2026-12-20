# 10 Semafoare System V {#10-system-v-semaphores}

Îți amintești de [blocarea fișierelor](flocking.md)? Ei bine, semafoarele
pot fi văzute ca niște mecanisme de lock consultativ (advisory) foarte
generale. Le poți folosi ca să controlezi accesul la fișiere, la
[memoria partajată](svshm.md) și, mă rog, cam la orice vrei. Ideea de
bază a unui semafor e că poți fie să-l setezi, fie să-l verifici, fie să
aștepți până se eliberează și apoi să-l setezi („test-n-set”). Oricât de
complicate ar deveni lucrurile de mai jos, ține minte aceste trei
operații.

Documentul ăsta îți dă o privire de ansamblu asupra semafoarelor și se
încheie cu un program care folosește semafoare ca să controleze accesul
la un fișier. (Recunosc, treaba asta s-ar putea face ușor și cu blocarea
fișierelor, dar e un exemplu bun, pentru că e mai ușor de înțeles decât,
să zicem, memoria partajată.)

## 10.1 Să luăm niște semafoare {#101-grabbing-some-semaphores}

Cu IPC-ul System V nu iei semafoare unul câte unul; iei *seturi* de
semafoare. Poți, desigur, să iei un set de semafoare care are un singur
semafor în el, dar ideea e că poți avea o grămadă de semafoare creând
un singur set de semafoare.

Cum creezi setul de semafoare? Cu un apel la `semget()`, care returnează
id-ul semaforului (de aici încolo îi vom spune `semid`):

```c
#include <sys/sem.h>

int semget(key_t key, int nsems, int semflg);
```

Ce e `key`? E un identificator unic, folosit de procese diferite ca să
găsească acest set de semafoare. (Această `key` va fi generată cu
`ftok()`, descrisă în [secțiunea despre cozile de mesaje](svmq.md#92-are-you-the-key-master).)

Următorul argument, `nsems`, este (ai ghicit!) numărul de semafoare din
acest set de semafoare. Numărul maxim depinde de sistem, dar probabil e
pe undeva pe la 32000. Dacă îți trebuie mai multe (nesătulule!), mai ia
pur și simplu un set de semafoare. Poți da `0` dacă te conectezi la un
set de semafoare care există deja, dar trebuie să dai un număr pozitiv
dacă creezi un set de semafoare nou.

În sfârșit, mai e argumentul `semflg`. El îi spune lui `semget()` ce
permisiuni să aibă noul set de semafoare, dacă vrei să creezi un set nou
sau doar să te conectezi la unul existent, și alte lucruri pe care le
poți căuta singur. Ca să creezi un set nou, poți face un SAU pe biți
între permisiuni și `IPC_CREAT`.

Iată un exemplu de apel care generează `key` cu `ftok()` și creează un
set de 10 semafoare, cu permisiunile 666 (`rw-rw-rw-`):

```c
#include <sys/ipc.h>
#include <sys/sem.h>

key_t key;
int semid;

key = ftok("/home/beej/somefile", 'E');
semid = semget(key, 10, 0666 | IPC_CREAT);
```

Felicitări! Ai creat un set nou de semafoare! După ce rulezi programul,
îl poți vedea cu comanda `ipcs`. (Nu uita să-l ștergi cu `ipcrm` când
ai terminat cu el!)

Stai! Atenție! *¡Advertencia! ¡No pongas las manos en la tolva!*
(Singura spaniolă pe care am învățat-o cât am lucrat la Pizza Hut în
1990. Era scrisă pe mașina de întins aluat.) Uite aici:

Când creezi prima oară niște semafoare, toate sunt neinițializate; e
nevoie de încă un apel ca să le marchezi libere (și anume la `semop()`
sau la `semctl()`, vezi secțiunile următoare.) Ce înseamnă asta? Ei
bine, înseamnă că crearea unui semafor nu e *atomică* (cu alte cuvinte,
nu se face dintr-un singur pas). Dacă două procese încearcă să creeze,
să inițializeze și să folosească un semafor în același timp, poate
apărea o condiție de cursă (race condition).

O cale de a ocoli problema e să ai un singur proces de inițializare,
care creează și inițializează semaforul cu mult înainte să pornească
procesele principale. Procesul principal doar îl folosește, dar nici
nu-l creează, nici nu-l distruge.

Stevens numește problema asta „defectul fatal” (fatal flaw) al
semaforului. El o rezolvă creând setul de semafoare cu flag-ul
`IPC_EXCL`. Dacă procesul 1 îl creează primul, procesul 2 va primi o
eroare la apel (cu `errno` setat la `EEXIST`.) În acel moment, procesul
2 va trebui să aștepte până când semaforul e inițializat de procesul 1.
De unde știe? Se pare că poate apela `semctl()` în mod repetat cu
flag-ul `IPC_STAT` și să se uite la câmpul `sem_otime` din structura
`struct semid_ds` returnată. Dacă acesta nu e zero, înseamnă că procesul
1 a făcut o operație pe semafor cu `semop()`, probabil ca să-l
inițializeze.

Pentru un exemplu, vezi programul demonstrativ
[`semdemo.c`](https://beej.us/guide/bgipc/source/examples/semdemo.c)[^1], de mai jos, în care în mare reimplementez
[codul lui Stevens](http://www.kohala.com/start/unpv22e/unpv22e.html).

Între timp, hai să sărim la secțiunea următoare și să vedem cum
inițializăm semafoarele noastre proaspăt create.

## 10.2 Controlul semafoarelor cu `semctl()` {#102-controlling-your-semaphores-with-semctl}

După ce ai creat seturile de semafoare, trebuie să le inițializezi cu o
valoare pozitivă, ca să arăți că resursa e disponibilă. Funcția
`semctl()` îți permite să schimbi atomic valorile unor semafoare
individuale sau ale unor seturi întregi de semafoare.

```c
int semctl(int semid, int semnum, int cmd, ... /*arg*/);
```

`semid` este id-ul setului de semafoare pe care l-ai primit mai devreme
din apelul la `semget()`. `semnum` este ID-ul semaforului a cărui
valoare vrei s-o modifici. `cmd` este ce vrei să faci cu semaforul cu
pricina. Ultimul „argument”, „`arg`”, dacă e nevoie de el, trebuie să
fie un `union semun`, pe care îl definești tu în codul tău ca fiind unul
dintre acestea:

```c
union semun {
    int val;               /* used for SETVAL only */
    struct semid_ds *buf;  /* used for IPC_STAT and IPC_SET */
    ushort *array;         /* used for GETALL and SETALL */
};
```

(Reține că `union semun` e acum definit în fișierele header ale
sistemelor Linux moderne. Totuși, nu știu ce macro de test de
funcționalitate (feature test macro) să folosești ca să afli asta, așa
că definește acest union doar dacă sistemul tău nu o face deja. Citește
documentația pentru `semctl()` pentru mai multe informații.)

Câmpurile din `union semun` se folosesc în funcție de valoarea
parametrului `cmd` dat lui `semctl()` (urmează o listă parțială; vezi
pagina de manual (man page) de pe sistemul tău pentru mai multe):

| `cmd` | Efect |
| :---: | --- |
| `SETVAL` | Setează valoarea semaforului indicat la valoarea din câmpul `val` al `union semun` primit. |
| `GETVAL` | Returnează valoarea semaforului dat. |
| `SETALL` | Setează valorile tuturor semafoarelor din set la valorile din array-ul spre care arată câmpul `array` al `union semun` primit. Parametrul `semnum` al lui `semctl()` nu e folosit.\< |
| `GETALL` | Ia valorile tuturor semafoarelor din set și le pune în array-ul spre care arată câmpul `array` al `union semun` primit. Parametrul `semnum` al lui `semctl()` nu e folosit. |
| `IPC_RMID` | Șterge din sistem setul de semafoare indicat. Parametrul `semnum` e ignorat. |
| `IPC_STAT` | Încarcă informații despre starea setului de semafoare în structura `struct semid_ds` spre care arată câmpul `buf` al `union semun`. |

Pentru curioși, iată conținutul (prescurtat) al lui `struct semid_ds`,
folosit în `union semun`:

```c
struct semid_ds {
    struct ipc_perm sem_perm;  /* Ownership and permissions
    time_t          sem_otime; /* Last semop time */
    time_t          sem_ctime; /* Last change time */
    unsigned short  sem_nsems; /* No. of semaphores in set */
};
```

Vom folosi câmpul `sem_otime` mai târziu, când scriem `initsem()` în
codul de exemplu de mai jos.

## 10.3 `semop()`: Putere atomică! {#103-semop-atomic-power}

Toate operațiile care setează, citesc sau fac test-n-set pe un semafor
folosesc apelul de sistem `semop()`. Acest apel de sistem e de uz
general, iar ce face e dictat de o structură care i se dă, `struct sembuf`:

```c
/* Warning! Members might not be in this order! */

struct sembuf {
    ushort sem_num;
    short sem_op;
    short sem_flg;
};
```

Desigur, `sem_num` este numărul semaforului din set pe care vrei să-l
modifici. Apoi, `sem_op` este ce vrei să faci cu acel semafor. Asta
înseamnă lucruri diferite, după cum `sem_op` e pozitiv, negativ sau
zero, așa cum arată tabelul următor:

| `sem_op` | Ce se întâmplă |
| :---: | --- |
| Negativ | Alocă resurse. Blochează procesul care apelează până când valoarea semaforului e mai mare sau egală cu valoarea absolută a lui `sem_op`. (Adică așteaptă până când alte procese au eliberat destule resurse ca acesta să le poată aloca.) Apoi adună (de fapt scade, fiindcă e negativ) valoarea lui `sem_op` la valoarea semaforului. |
| Pozitiv | Eliberează resurse. Valoarea lui `sem_op` se adună la valoarea semaforului. |
| Zero | Procesul acesta va aștepta până când semaforul cu pricina ajunge la 0. |

Deci, în mare, ce faci e să umpli un `struct sembuf` cu ce valori vrei,
apoi să apelezi `semop()`, așa:

```c
int semop(int semid, struct sembuf *sops,
          unsigned int nsops);
```

Argumentul `semid` e numărul obținut din apelul la `semget()`. Urmează
`sops`, care e un pointer la `struct sembuf` pe care l-ai umplut cu
comenzile pentru semafor. Dacă vrei, totuși, poți face un array de
`struct sembuf`-uri ca să faci o mulțime de operații pe semafoare în
același timp. `semop()` știe că faci asta din argumentul `nsop`, care
spune câte `struct sembuf`-uri îi trimiți. Dacă ai doar unul, ei bine,
pune `1` la acest argument.

Un câmp din `struct sembuf` pe care nu l-am pomenit e câmpul `sem_flg`,
prin care programul poate da flag-uri care schimbă mai departe efectul
apelului la `semop()`.

Unul dintre aceste flag-uri e `IPC_NOWAIT` care, cum îi spune și
numele, face ca apelul la `semop()` să se întoarcă cu eroarea `EAGAIN`
dacă dă de o situație în care în mod normal s-ar bloca. E bun în
situațiile în care vrei să „întrebi din când în când” (poll) dacă poți
aloca o resursă.

Un alt flag foarte util e `SEM_UNDO`. El face ca `semop()` să țină
minte, într-un fel, schimbarea făcută pe semafor. Când programul se
termină, kernelul va anula automat toate schimbările care au fost
marcate cu flag-ul `SEM_UNDO`. Desigur, programul tău ar trebui să facă
tot ce poate ca să elibereze resursele pe care le marchează folosind
semaforul, dar uneori asta nu e posibil, când programul primește un
`SIGKILL` sau se întâmplă vreo altă prăbușire groaznică.

## 10.4 Distrugerea unui semafor {#104-destroying-a-semaphore}

Sunt două feluri de a scăpa de un semafor: unul e să folosești comanda
Unix `ipcrm`. Celălalt e printr-un apel la `semctl()` cu `cmd` setat la
`IPC_RMID`.

În mare, vrei să apelezi `semctl()` și să setezi `semid` la ID-ul
semaforului pe care vrei să-l elimini. `cmd` trebuie setat la
`IPC_RMID`, care îi spune lui `semctl()` să șteargă acest set de
semafoare. Parametrul `semnum` nu are niciun rost în contextul
`IPC_RMID` și poate fi pur și simplu setat la zero.

Iată un exemplu de apel care face praf un set de semafoare:

```c
int semid; 
.
.
semid = semget(...);
.
.
semctl(semid, 0, IPC_RMID);
```

Floare la ureche.

## 10.5 Programe de exemplu {#105-sample-programs}

Sunt două. Primul, `semdemo.c`, creează semaforul dacă e nevoie și face
cu el niște blocări de fișiere de formă, într-un demo foarte
asemănător cu cel din documentul despre [blocarea fișierelor](flocking.md). Al doilea
program, `semrm.c`, e folosit ca să distrugă semaforul (din nou, se
poate folosi și `ipcrm` pentru asta.)

Ideea e să rulezi `semdemo.c` în câteva ferestre și să vezi cum
interacționează toate procesele. Când ai terminat, folosește `semrm.c`
ca să ștergi semaforul. Ai putea încerca să ștergi semaforul și în timp
ce rulează `semdemo.c`, doar ca să vezi ce fel de erori apar.

Iată [`semdemo.c`](https://beej.us/guide/bgipc/source/examples/semdemo.c)[^2], cu tot cu o funcție numită
`initsem()` care ocolește condițiile de cursă ale semaforului, în stilul
lui Stevens:

```c numbers
#include <stdlib.h>
#include <unistd.h>
#include <errno.h>
#include <sys/types.h>
#include <sys/ipc.h>
#include <sys/sem.h>

#define MAX_RETRIES 10

#ifdef NEED_SEMUN
/* Defined in sys/sem.h as required by POSIX now */
union semun {
    int val;
    struct semid_ds *buf;
    ushort *array;
};
#endif

/*
** initsem() -- more-than-inspired by W. Richard Stevens' UNIX Network
** Programming 2nd edition, volume 2, lockvsem.c, page 295.
*/
int initsem(key_t key, int nsems)  /* key from ftok() */
{
    int i;
    union semun arg;
    struct semid_ds buf;
    struct sembuf sb;
    int semid;

    semid = semget(key, nsems, IPC_CREAT | IPC_EXCL | 0666);

    if (semid >= 0) { /* we got it first */
            sb.sem_op = 1; sb.sem_flg = 0;
            arg.val = 1;

            printf("press return\n"); getchar();

            for(sb.sem_num = 0; sb.sem_num < nsems; sb.sem_num++) { 
                    /* do a semop() to "free" the semaphores. */
                    /* this sets the sem_otime field, as needed below. */
                    if (semop(semid, &sb, 1) == -1) {
                            int e = errno;
                            semctl(semid, 0, IPC_RMID); /* clean up */
                            errno = e;
                            return -1; /* error, check errno */
                    }
            }

    } else if (errno == EEXIST) { /* someone else got it first */
            int ready = 0;

            semid = semget(key, nsems, 0); /* get the id */
            if (semid < 0) return semid; /* error, check errno */

            /* wait for other process to initialize the semaphore: */
            arg.buf = &buf;
            for(i = 0; i < MAX_RETRIES && !ready; i++) {
                    semctl(semid, nsems-1, IPC_STAT, arg);
                    if (arg.buf->sem_otime != 0) {
                            ready = 1;
                    } else {
                            sleep(1);
                    }
            }
            if (!ready) {
                    errno = ETIME;
                    return -1;
            }
    } else {
            return semid; /* error, check errno */
    }

    return semid;
}

int main(void)
{
    key_t key;
    int semid;
    struct sembuf sb;
    
    sb.sem_num = 0;
    sb.sem_op = -1;  /* set to allocate resource */
    sb.sem_flg = SEM_UNDO;

    if ((key = ftok("semdemo.c", 'J')) == -1) {
            perror("ftok");
            exit(1);
    }

    /* grab the semaphore set created by seminit.c: */
    if ((semid = initsem(key, 1)) == -1) {
            perror("initsem");
            exit(1);
    }

    printf("Press return to lock: ");
    getchar();
    printf("Trying to lock...\n");

    if (semop(semid, &sb, 1) == -1) {
            perror("semop");
            exit(1);
    }

    printf("Locked.\n");
    printf("Press return to unlock: ");
    getchar();

    sb.sem_op = 1; /* free resource */
    if (semop(semid, &sb, 1) == -1) {
            perror("semop");
            exit(1);
    }

    printf("Unlocked\n");

    return 0;
}
```

Iată [`semrm.c`](https://beej.us/guide/bgipc/source/examples/semrm.c)[^3], ca să ștergi semaforul când ai
terminat:

```c numbers
#include <stdlib.h>
#include <errno.h>
#include <sys/types.h>
#include <sys/ipc.h>
#include <sys/sem.h>

int main(void)
{
    key_t key;
    int semid;
    union semun arg;

    if ((key = ftok("semdemo.c", 'J')) == -1) {
            perror("ftok");
            exit(1);
    }

    /* grab the semaphore set created by seminit.c: */
    if ((semid = semget(key, 1, 0)) == -1) {
            perror("semget");
            exit(1);
    }

    /* remove it: */
    if (semctl(semid, 0, IPC_RMID, 0) == -1) {
            perror("semctl");
            exit(1);
    }

    return 0;
}
```

Ce distractiv, nu? Sunt sigur că o să renunți la Quake[^4] ca să te
joci toată ziua cu chestiile astea cu semafoare!

## 10.6 Rezumat {#106-summary}

Poate că am subestimat cât de utile sunt semafoarele. Te asigur, sunt
foarte foarte foarte utile când ai de-a face cu concurența. Deseori sunt
și mai rapide decât lock-urile obișnuite pe fișiere. Și le poți folosi
și pe alte lucruri care nu sunt fișiere, cum ar fi
[segmentele de memorie partajată](svshm.md)! De fapt, ca să fiu sincer,
uneori e greu să trăiești fără ele.

Ori de câte ori ai mai multe procese care trec printr-o secțiune critică
de cod, frate, îți trebuie semafoare. Ai o grămadă de ele, așa că mai
bine le folosești.

[^1]: <https://beej.us/guide/bgipc/source/examples/semdemo.c>

[^2]: <https://beej.us/guide/bgipc/source/examples/semdemo.c>

[^3]: <https://beej.us/guide/bgipc/source/examples/semrm.c>

[^4]: Sau ce joc FPS care creează dependență o mai fi la modă în zilele
    noastre.
