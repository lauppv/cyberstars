# 11 Segmente de memorie partajată System V {#11-system-v-shared-memory-segments}

Partea mișto la segmentele de memorie partajată e că sunt exact ce
spune numele: un segment de memorie împărțit între procese. Adică, gândește-te
ce potențial are asta! Ai putea aloca un bloc cu informațiile
jucătorilor pentru un joc multiplayer și fiecare proces să-l acceseze
când are chef! Distracție, distracție, distracție. (Desigur, fișierele
mapate în memorie fac același lucru și au în plus avantajul persistenței,
deși vin cu aceleași avertismente ca memoria partajată.)

Sunt, ca de obicei, mai multe capcane la care trebuie să fii atent, dar
până la urmă e totul destul de ușor. Vezi tu, doar te conectezi la
segmentul de memorie partajată și primești un pointer la memorie. Poți
citi și scrie prin acest pointer și toate schimbările pe care le faci vor
fi vizibile pentru toți ceilalți conectați la segment. Nimic nu e mai
simplu. Ba da, de fapt este, dar încercam doar să te fac să te simți mai
în largul tău.

## 11.1 Crearea segmentului și conectarea {#111-creating-the-segment-and-connecting}

La fel ca la celelalte forme de IPC System V, un segment de memorie
partajată e creat și te conectezi la el prin apelul `shmget()`:

```c
int shmget(key_t key, size_t size, int shmflg);
```

Dacă reușește, `shmget()` returnează un identificator pentru segmentul
de memorie partajată. Argumentul `key` trebuie creat la fel cum am arătat
în documentul despre [cozile de mesaje](svmq.md#92-are-you-the-key-master), folosind `ftok()`.
Următorul argument, `size`, e mărimea în bytes a segmentului de memorie
partajată. În sfârșit, `shmflg` trebuie setat la permisiunile
segmentului, cu un SAU pe biți cu `IPC_CREAT` dacă vrei să creezi
segmentul, dar altfel poate fi `0`. (Nu strică să dai `IPC_CREAT` de
fiecare dată: dacă segmentul există deja, pur și simplu te conectează
la el.)

Iată un exemplu de apel care creează un segment de 1K cu permisiunile
`644` (`rw-r--r--`):

```c
key_t key;
int shmid;

key = ftok("/home/beej/somefile3", 'R');
shmid = shmget(key, 1024, 0644 | IPC_CREAT);
```

(S-ar putea să nu se creeze chiar un segment de 1K, pentru că sistemul
de operare are voie să mărească dimensiunea ca să se potrivească cu
constrângerile lui interne. De exemplu, pe un sistem cu pagini virtuale
de 4K, probabil mărimea va fi crescută la 4K. Desigur, programul tău
nici nu va ști, nici nu-i va păsa; e doar un detaliu de implementare.)

Dar cum obții un pointer la acele date din handle-ul `shmid`? Răspunsul
e apelul `shmat()`, din secțiunea următoare.

## 11.2 Atașează-mă: cum obții un pointer la segment {#112-attach-megetting-a-pointer-to-the-segment}

Înainte să poți folosi un segment de memorie partajată, trebuie să te
atașezi la el cu apelul `shmat()`:

```c
void *shmat(int `shmid`, void *`shmaddr`, int `shmflg`);
```

Ce înseamnă toate astea? Ei bine, `shmid` e ID-ul memoriei partajate pe
care l-ai primit din apelul la `shmget()`. Urmează `shmaddr`, prin care
îi poți spune lui `shmat()` ce adresă anume să folosească, dar ar trebui
să-l setezi pur și simplu la `0` și să lași sistemul de operare să aleagă
adresa pentru tine. În sfârșit, `shmflg` poate fi setat la `SHM_RDONLY`
dacă vrei doar să citești din el, altfel `0`. (Uită-te în paginile de
manual (man pages) după alte flag-uri utile care pot fi adăugate.)

Iată un exemplu mai complet despre cum obții un pointer la un segment de
memorie partajată:

```c
key_t key;
int shmid;
char *data;

key = ftok("/home/beej/somefile3", 'R');
shmid = shmget(key, 1024, 0644 | IPC_CREAT);
data = shmat(shmid, (void *)0, 0);
```

Și *bam*! Ai pointerul la segmentul de memorie partajată! Observă că
`shmat()` returnează un pointer `void`, iar noi îl tratăm, în cazul ăsta,
ca pe un pointer `char`. Îl poți trata ca pe orice vrei, în funcție de
ce fel de date ai acolo. Pointerii la array-uri de structuri sunt la fel
de acceptabili ca orice altceva.

De asemenea, e interesant de observat că `shmat()` returnează `-1` când
eșuează (la fel ca `mmap()`). Dar cum pui `-1` într-un pointer `void`?
Faci pur și simplu un cast în comparația care verifică erorile:

```c
data = shmat(shmid, (void *)0, 0);
if (data == MAP_FAILED)
    perror("shmat");
```

(E important de reținut că întregul e convertit (cast) la pointer, nu
pointerul returnat la întreg. E o diferență subtilă, dar a doua variantă
nu e mereu portabilă între arhitecturi. Mai reține că cast-ul e la
`void*` și nu la `char*`, cum te-ai aștepta. Fiindcă limbajul garantează
că conversiile implicite de la `void*` la orice alt fel de pointer sunt
mereu sigure și de încredere, e mai bine să folosești `void*` și să lași
compilatorul să facă treaba.)

Acum nu mai ai decât să schimbi datele spre care arată, ca la orice
pointer. Sunt câteva exemple în secțiunea următoare.

## 11.3 Citire și scriere {#113-reading-and-writing}

Să zicem că ai pointerul `data` din exemplul de mai sus. E un pointer
`char`, deci vom citi și scrie caractere prin el. Mai mult, ca să fie
simplu, să zicem că segmentul de memorie partajată de 1K conține un șir
terminat cu null.

Nici că se putea mai ușor. Fiindcă acolo e doar un șir, îl putem afișa
așa:

```c
printf("shared contents: %s\n", data);
```

Și am putea pune ceva în el la fel de ușor, așa:

```c
printf("Enter a string: ");
fgets(data, 1024, stdin);
```

Desigur, cum am zis mai devreme, poți avea acolo și alte date în afară
de `char`-uri. Le folosesc doar ca exemplu. Pornesc de la ideea că știi
destul de bine pointerii din C ca să te descurci cu orice fel de date
bagi acolo.

## 11.4 Detașarea de segmente și ștergerea lor {#114-detaching-from-and-deleting-segments}

Când ai terminat cu segmentul de memorie partajată, programul tău ar
trebui să se detașeze de el cu apelul `shmdt()` (dacă nu o faci, asta se
va întâmpla automat când procesul se termină):

```c
int shmdt(void *`shmaddr`);
```

Singurul argument, `shmaddr`, e adresa pe care ai primit-o de la
`shmat()`. Funcția returnează `-1` la eroare și `0` dacă reușește.

Când te detașezi de segment, el nu e distrus. Nici nu e șters când
*toată lumea* se detașează de el. Trebuie să-l distrugi explicit cu un
apel la `shmctl()`, asemănător cu apelurile de control pentru celelalte
funcții IPC System V:

```c
shmctl(shmid, IPC_RMID, NULL);
```

Apelul de mai sus șterge segmentul de memorie partajată, presupunând că
nimeni altcineva nu mai e atașat la el. Funcția `shmctl()` face însă mult
mai multe decât atât și merită studiată. (Pe cont propriu, desigur,
fiindcă asta e doar o privire de ansamblu!)

Ca întotdeauna, poți distruge segmentul de memorie partajată din linia
de comandă cu comanda Unix `ipcrm`. Și ai grijă să nu lași segmente de
memorie partajată nefolosite care stau degeaba și irosesc resursele
sistemului. Toate obiectele IPC System V pe care le deții pot fi văzute
cu comanda `ipcs`.

## 11.5 Concurența {#115-concurrency}

Ce sunt problemele de concurență? Ei bine, fiindcă ai mai multe procese
care modifică segmentul de memorie partajată, e posibil să apară anumite
erori când segmentul e actualizat simultan.
Acest acces *concurent* e aproape mereu o problemă când ai mai mulți
scriitori pe un obiect partajat.

Soluția e să folosești [semafoare](svsemaphores.md) ca să blochezi
segmentul de memorie partajată cât timp un proces scrie în el. (Uneori
lock-ul va cuprinde atât o citire, cât și o scriere în memoria
partajată, în funcție de ce faci.)

O discuție adevărată despre concurență depășește scopul acestui document,
și poate vrei să citești [articolul de pe Wikipedia despre
subiect](https://en.wikipedia.org/wiki/Concurrency)[^1]. Te las doar cu asta: dacă începi să vezi
inconsecvențe ciudate în datele partajate când conectezi două sau mai
multe procese la ele, s-ar putea foarte bine să ai o problemă de
concurență.

## 11.6 Cod de exemplu {#116-sample-code}

Acum că te-am pregătit cu toate pericolele accesului concurent la un
segment de memorie partajată fără semafoare, o să-ți arăt un demo care
face exact asta. Fiindcă nu e o aplicație critică și e puțin probabil să
accesezi datele partajate în același timp cu un alt proces, o să las
semafoarele deoparte, ca să fie simplu.

Programul ăsta face unul din două lucruri: dacă îl rulezi fără parametri
în linia de comandă, afișează conținutul segmentului de memorie
partajată. Dacă îi dai un parametru în linia de comandă, pune acel
parametru în segmentul de memorie partajată.

Iată codul pentru [`shmdemo.c`](https://beej.us/guide/bgipc/source/examples/shmdemo.c)[^2]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/types.h>
#include <sys/ipc.h>
#include <sys/shm.h>

#define SHM_SIZE 1024  /* make it a 1K shared memory segment */

int main(int argc, char *argv[])
{
    key_t key;
    int shmid;
    char *data;
    int mode;

    if (argc > 2) {
            fprintf(stderr, "usage: shmdemo [data_to_write]\n");
            exit(1);
    }

    /* make the key: */
    if ((key = ftok("shmdemo.c", 'R')) == -1) {
            perror("ftok");
            exit(1);
    }

    /* connect to (and possibly create) the segment: */
    if ((shmid = shmget(key, SHM_SIZE, 0644 | IPC_CREAT)) == -1) {
            perror("shmget");
            exit(1);
    }

    /* attach to the segment to get a pointer to it: */
    data = shmat(shmid, (void *)0, 0);

    /* we _could_ use MAP_FAILED, but technically that's not */
    /* the defined return value. System V failed on this one! */
    if (data == (void *)(-1)) {
            perror("shmat");
            exit(1);
    }

    /* read or modify the segment, based on the command line: */
    if (argc == 2) {
            printf("writing to segment: \"%s\"\n", argv[1]);
            strncpy(data, argv[1], SHM_SIZE);
            data[SHM_SIZE-1] = '\0';
    } else
            printf("segment contains: \"%s\"\n", data);

    /* detach from the segment: */
    if (shmdt(data) == -1) {
            perror("shmdt");
            exit(1);
    }

    return 0;
}
```

De obicei, un proces se atașează la segment și rulează o vreme, în timp
ce alte programe modifică și citesc segmentul partajat. E fain să vezi
un proces cum actualizează segmentul și cum schimbările apar la celelalte
procese. Din nou, ca să fie simplu, codul de exemplu nu face asta, dar
poți vedea cum datele sunt împărțite între procese independente.

În plus, aici nu e niciun cod care să șteargă segmentul, așa că nu uita
s-o faci când ai terminat de jucat cu el.

[^1]: <https://en.wikipedia.org/wiki/Concurrency>

[^2]: <https://beej.us/guide/bgipc/source/examples/shmdemo.c>
