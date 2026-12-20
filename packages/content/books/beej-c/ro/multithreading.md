# 39 Multithreading {#39-multithreading}

C11 a adus, în mod oficial, multithreading-ul în limbajul C. Seamănă
straniu de mult cu [thread-urile POSIX](https://en.wikipedia.org/wiki/POSIX_Threads)[^1], dacă le-ai folosit vreodată.

Iar dacă nu le-ai folosit, nicio grijă. O să le luăm pe rând.

Reține totuși că n-am de gând să fac din asta un ghid clasic și complet
de multithreading[^2]; pentru asta va trebui să iei o altă carte, foarte
groasă, special pe subiect. Îmi pare rău!

Thread-urile sunt o funcționalitate opțională. Dacă un compilator C11+
definește `__STDC_NO_THREADS__`, thread-urile **nu** vor fi prezente în
bibliotecă. De ce au ales un sens negativ pentru macro-ul ăsta nu pricep,
dar asta e.

Poți să verifici asta așa:

```c
#ifdef __STDC_NO_THREADS__
#error I need threads to build this program!
#endif
```

De asemenea, s-ar putea să trebuiască să dai niște opțiuni linker-ului la
build. Pe sistemele de tip Unix, încearcă să adaugi un `-lpthreads` la
sfârșitul liniei de comandă, ca să legi biblioteca `pthreads`[^3]:

```shell
gcc -std=c11 -o foo foo.c -lpthreads
```

Dacă primești erori de la linker pe sistemul tău, s-ar putea să fie din
cauză că biblioteca potrivită n-a fost inclusă.

## 39.1 Context {#391-background}

Thread-urile sunt un mod de a pune toate nucleele alea strălucitoare de
CPU, pe care ai dat bani, să lucreze pentru tine în același program.

În mod normal, un program C rulează pe un singur nucleu de CPU. Dar dacă
știi cum să împarți munca, poți da bucăți din ea mai multor thread-uri și
le poți pune să lucreze simultan.

Deși specificația nu spune asta, pe sistemul tău e foarte probabil ca C
(sau sistemul de operare, la cererea lui) să încerce să distribuie
thread-urile pe toate nucleele CPU-ului tău.

Iar dacă ai mai multe thread-uri decât nuclee, e în regulă. Doar că nu vei
obține toate câștigurile alea dacă toate se bat pentru timp de CPU.

## 39.2 Lucruri pe care le poți face {#392-things-you-can-do}

Poți crea un thread. El va începe să ruleze funcția pe care o specifici.
Thread-ul părinte care l-a pornit va continua și el să ruleze.

Și poți aștepta ca thread-ul să se termine. Asta se numește *join*
(alăturare).

Sau, dacă nu-ți pasă când se termină thread-ul și nu vrei să aștepți, îl
poți *detașa* (detach).

Un thread poate *ieși* (exit) explicit, sau poate să încheie implicit
socotelile returnând din funcția lui principală.

Un thread poate și să *doarmă* (sleep) o perioadă de timp, fără să facă
nimic în timp ce alte thread-uri rulează.

Programul `main()` e și el un thread.

În plus, avem stocare locală pentru thread-uri (thread local storage),
mutex-uri și variabile de condiție. Dar mai multe despre astea mai
încolo. Deocamdată hai să ne uităm doar la elementele de bază.

## 39.3 Data race-uri și biblioteca standard {#393-data-races-and-the-standard-library}

Unele funcții din biblioteca standard (de exemplu `asctime()` și
`strtok()`) returnează sau folosesc elemente de date `static` care nu sunt
sigure pentru thread-uri (threadsafe). Dar în general, dacă nu se spune
altfel, biblioteca standard face eforturi să fie sigură[^4].

Totuși, fii cu ochii în patru. Dacă o funcție din biblioteca standard
păstrează o stare între apeluri într-o variabilă care nu e a ta, sau dacă o
funcție returnează un pointer către ceva ce nu i-ai dat tu, nu e sigură
pentru thread-uri.

## 39.4 Crearea thread-urilor și așteptarea lor {#394-creating-and-waiting-for-threads}

Hai să meșterim ceva!

O să facem niște thread-uri (create) și o să așteptăm să se termine
(join).

Mai întâi însă avem un pic de înțeles.

Fiecare thread e identificat printr-o variabilă opacă de tip `thrd_t`. E
un identificator unic pentru fiecare thread din programul tău. Când creezi
un thread, el primește un ID nou.

Tot când faci thread-ul, trebuie să-i dai un pointer către o funcție pe
care s-o ruleze și un pointer către un argument pe care să i-l transmită
(sau `NULL` dacă n-ai nimic de transmis).

Thread-ul își va începe execuția în funcția pe care o specifici.

Când vrei să aștepți ca un thread să se termine, trebuie să-i specifici
ID-ul, ca să știe C pe care să-l aștepte.

Deci ideea de bază e:

1.  Scrie o funcție care să joace rolul de „`main`” al thread-ului. Nu e
    `main()` propriu-zis, dar e analoagă cu el. Thread-ul va începe să
    ruleze acolo.
2.  Din thread-ul principal, pornește un thread nou cu `thrd_create()` și dă-i un pointer către funcția de
    rulat.
3.  În funcția aceea, pune thread-ul să facă tot ce are de făcut.
4.  Între timp, thread-ul principal poate continua să facă tot ce are
    *el* de făcut.
5.  Când decide thread-ul principal, poate aștepta ca thread-ul copil să
    se termine, apelând `thrd_join()`.
    În general **trebuie** să faci `thrd_join()` pe thread ca să faci
    curat după el, altfel vei avea scurgeri de memorie[^5]

`thrd_create()` primește un pointer către funcția de rulat, care e de tip
`thrd_start_t`, adică `int (*)(void *)`. Tradus din chinezește, asta
înseamnă „un pointer către o funcție care primește un `void*` ca argument
și returnează un `int`.”

Hai să facem un thread! Îl vom porni din thread-ul principal cu
`thrd_create()` ca să ruleze o funcție, vom face alte lucruri, apoi vom
aștepta să se termine cu `thrd_join()`. Am numit funcția principală a
thread-ului `run()`, dar o poți numi oricum, atâta timp cât tipurile se
potrivesc cu `thrd_start_t`.

```c numbers
#include <stdio.h>
#include <threads.h>

// This is the function the thread will run. It can be called anything.
//
// arg is the argument pointer passed to `thrd_create()`.
//
// The parent thread will get the return value back from `thrd_join()`'
// later.

int run(void *arg)
{
    int *a = arg;  // We'll pass in an int* from thrd_create()

    printf("THREAD: Running thread with arg %d\n", *a);

    return 12;  // Value to be picked up by thrd_join() (chose 12 randomly)
}

int main(void)
{
    thrd_t t;  // t will hold the thread ID
    int arg = 3490;

    printf("Launching a thread\n");

    // Launch a thread to the run() function, passing a pointer to 3490
    // as an argument. Also stored the thread ID in t:

    thrd_create(&t, run, &arg);

    printf("Doing other things while the thread runs\n");

    printf("Waiting for thread to complete...\n");

    int res;  // Holds return value from the thread exit

    // Wait here for the thread to complete; store the return value
    // in res:

    thrd_join(t, &res);

    printf("Thread exited with return value %d\n", res);
}
```

Vezi cum am făcut acolo `thrd_create()` ca să apelăm funcția `run()`?
Apoi am făcut alte lucruri în `main()`, după care ne-am oprit și am
așteptat ca thread-ul să se termine cu `thrd_join()`.

Exemplu de ieșire (a ta poate să difere):

```text
Launching a thread
Doing other things while the thread runs
Waiting for thread to complete...
THREAD: Running thread with arg 3490
Thread exited with return value 12
```

`arg`-ul pe care îl transmiți funcției trebuie să aibă o durată de viață
destul de lungă încât thread-ul să apuce să-l preia înainte să dispară. De
asemenea, nu trebuie să fie suprascris de thread-ul principal înainte ca
thread-ul nou să-l poată folosi.

Hai să ne uităm la un exemplu care pornește 5 thread-uri. Un lucru de
observat aici e cum folosim un array de `thrd_t`-uri ca să ținem evidența
tuturor ID-urilor de thread.

```c numbers
#include <stdio.h>
#include <threads.h>

int run(void *arg)
{
    int i = *(int*)arg;

    printf("THREAD %d: running!\n", i);

    return i;
}

#define THREAD_COUNT 5

int main(void)
{
    thrd_t t[THREAD_COUNT];

    int i;

    printf("Launching threads...\n");
    for (i = 0; i < THREAD_COUNT; i++)

        // NOTE! In the following line, we pass a pointer to i, 
        // but each thread sees the same pointer. So they'll
        // print out weird things as i changes value here in
        // the main thread! (More in the text, below.)

        thrd_create(t + i, run, &i);

    printf("Doing other things while the thread runs...\n");
    printf("Waiting for thread to complete...\n");

    for (int i = 0; i < THREAD_COUNT; i++) {
        int res;
        thrd_join(t[i], &res);

        printf("Thread %d complete!\n", res);
    }

    printf("All threads complete!\n");
}
```

Când pornesc thread-urile, număr cu `i` de la 0 la 4. Și transmit un
pointer către el lui `thrd_create()`. Pointerul ăsta ajunge în rutina
`run()`, unde facem o copie a lui.

Destul de simplu? Iată ieșirea:

```text
Launching threads...
THREAD 2: running!
THREAD 3: running!
THREAD 4: running!
THREAD 2: running!
Doing other things while the thread runs...
Waiting for thread to complete...
Thread 2 complete!
Thread 2 complete!
THREAD 5: running!
Thread 3 complete!
Thread 4 complete!
Thread 5 complete!
All threads complete!
```

Ceee…? Unde e `THREAD 0`? Și de ce avem un `THREAD 5`, când e clar că `i`
nu e niciodată mai mare de `4` când apelăm `thrd_create()`? Și doi de
`THREAD 2`? Nebunie!

Aici intrăm pe tărâmul distractiv al *race condition*-urilor (condiții de cursă). Thread-ul principal
modifică `i` înainte ca thread-ul să apuce să-l copieze. Ba chiar `i`
ajunge până la `5` și termină bucla înainte ca ultimul thread să apuce să-l
copieze.

Avem nevoie de o variabilă separată pentru fiecare thread, la care să ne
putem referi, ca s-o putem transmite drept `arg`.

Am putea avea un array mare din astea. Sau am putea face `malloc()` pentru
spațiu (și să-l eliberăm undeva – poate chiar în thread.)

Hai să încercăm asta:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <threads.h>

int run(void *arg)
{
    int i = *(int*)arg;  // Copy the arg

    free(arg);  // Done with this

    printf("THREAD %d: running!\n", i);

    return i;
}

#define THREAD_COUNT 5

int main(void)
{
    thrd_t t[THREAD_COUNT];

    int i;

    printf("Launching threads...\n");
    for (i = 0; i < THREAD_COUNT; i++) {

        // Get some space for a per-thread argument:

        int *arg = malloc(sizeof *arg);
        *arg = i;

        thrd_create(t + i, run, arg);
    }

    // ...
```

Observă că pe liniile 27-30 facem `malloc()` pentru spațiul unui `int` și
copiem valoarea lui `i` în el. Fiecare thread nou primește propria
variabilă proaspăt alocată cu `malloc()`, iar noi transmitem un pointer
către ea funcției `run()`.

După ce `run()` își face propria copie a lui `arg` pe linia 7, face
`free()` pe `int`-ul alocat cu `malloc()`. Iar acum, că are propria copie,
poate face ce vrea cu ea.

Și o rulare arată rezultatul:

```text
Launching threads...
THREAD 0: running!
THREAD 1: running!
THREAD 2: running!
THREAD 3: running!
Doing other things while the thread runs...
Waiting for thread to complete...
Thread 0 complete!
Thread 1 complete!
Thread 2 complete!
Thread 3 complete!
THREAD 4: running!
Thread 4 complete!
All threads complete!
```

Gata! Thread-urile 0-4 sunt toate la datorie!

Rularea ta poate să difere – felul în care thread-urile sunt programate să
ruleze nu ține de specificația C. Vedem în exemplul de mai sus că
thread-ul 4 nici măcar n-a început până când thread-urile 0-1 nu s-au
terminat. De fapt, dacă îl rulez din nou, probabil obțin o altă ieșire.
Nu putem garanta o ordine de execuție a thread-urilor.

## 39.5 Detașarea thread-urilor {#395-detaching-threads}

Dacă vrei să pornești un thread și să uiți de el (fire-and-forget, adică
să nu mai trebuiască să-i faci `thrd_join()` mai târziu), poți face asta
cu `thrd_detach()`.

Asta îi ia thread-ului părinte posibilitatea de a primi valoarea returnată
de thread-ul copil, dar dacă nu-ți pasă de asta și vrei doar ca
thread-urile să facă curat frumos singure după ele, asta e calea.

Practic o să facem asta:

```c
thrd_create(&t, run, NULL);
thrd_detach(t);
```

unde apelul `thrd_detach()` e thread-ul părinte care spune: „Hei, n-o să
aștept ca thread-ul ăsta copil să se termine cu `thrd_join()`. Așa că
fă-i tu curat singur când se termină.”

```c numbers
#include <stdio.h>
#include <threads.h>

int run(void *arg)
{
    (void)arg;

    //printf("Thread running! %lu\n", thrd_current()); // non-portable!
    printf("Thread running!\n");

    return 0;
}

#define THREAD_COUNT 10

int main(void)
{
    thrd_t t;

    for (int i = 0; i < THREAD_COUNT; i++) {
        thrd_create(&t, run, NULL);
        thrd_detach(t);               // <-- DETACH!
    }

    // Sleep for a second to let all the threads finish
    thrd_sleep(&(struct timespec){.tv_sec=1}, NULL);
}
```

Reține că în codul ăsta punem thread-ul principal să doarmă 1 secundă cu
`thrd_sleep()` – mai multe despre asta mai încolo.

Tot în funcția `run()` am acolo o linie pusă în comentariu care afișează
ID-ul thread-ului ca `unsigned long`. Asta nu e portabil, pentru că
specificația nu spune ce tip e de fapt un `thrd_t` pe dedesubt – din câte
știm, ar putea fi un `struct`. Dar linia aia merge pe sistemul meu.

Ceva interesant pe care l-am văzut când am rulat codul de mai sus și am
afișat ID-urile thread-urilor a fost că unele thread-uri aveau ID-uri
duplicate! Pare că n-ar trebui să fie posibil, dar C are voie să
*refolosească* ID-urile de thread după ce thread-ul corespunzător a ieșit.
Deci ce vedeam eu era că unele thread-uri își terminau treaba înainte ca
altele să fie pornite.

## 39.6 Date locale pentru thread-uri {#396-thread-local-data}

Thread-urile sunt interesante pentru că nu au propria memorie dincolo de
variabilele locale. Dacă vrei o variabilă `static` sau o variabilă cu
domeniu de vizibilitate de fișier, toate thread-urile vor vedea aceeași
variabilă.

Asta poate duce la race condition-uri, în care se întâmplă *Chestii
Ciudate*™.

Uită-te la exemplul ăsta. Avem o variabilă `static` `foo` cu domeniu de
vizibilitate de bloc în `run()`. Variabila asta va fi vizibilă pentru
toate thread-urile care trec prin funcția `run()`. Iar diversele
thread-uri chiar pot să se calce unele pe altele pe bătături.

Fiecare thread copiază `foo` într-o variabilă locală `x` (care nu e
partajată între thread-uri – fiecare thread are propria stivă de apeluri).
Deci *ar trebui* să fie egale, nu?

Iar prima dată când le afișăm, sunt[^6]. Dar imediat după aia verificăm
ca să ne asigurăm că sunt încă egale.

Și *de obicei* sunt. Dar nu întotdeauna!

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <threads.h>

int run(void *arg)
{
    int n = *(int*)arg;  // Thread number for humans to differentiate

    free(arg);

    static int foo = 10;  // Static value shared between threads

    int x = foo;  // Automatic local variable--each thread has its own

    // We just assigned x from foo, so they'd better be equal here.
    // (In all my test runs, they were, but even this isn't guaranteed!)

    printf("Thread %d: x = %d, foo = %d\n", n, x, foo);

    // And they should be equal here, but they're not always!
    // (Sometimes they were, sometimes they weren't!)

    // What happens is another thread gets in and increments foo
    // right now, but this thread's x remains what it was before!

    if (x != foo) {
        printf("Thread %d: Craziness! x != foo! %d != %d\n", n, x, foo);
    }

    foo++;  // Increment shared value

    return 0;
}

#define THREAD_COUNT 5

int main(void)
{
    thrd_t t[THREAD_COUNT];

    for (int i = 0; i < THREAD_COUNT; i++) {
        int *n = malloc(sizeof *n);  // Holds a thread serial number
        *n = i;
        thrd_create(t + i, run, n);
    }

    for (int i = 0; i < THREAD_COUNT; i++) {
        thrd_join(t[i], NULL);
    }
}
```

Iată un exemplu de ieșire (deși diferă de la o rulare la alta):

```text
Thread 0: x = 10, foo = 10
Thread 1: x = 10, foo = 10
Thread 1: Craziness! x != foo! 10 != 11
Thread 2: x = 12, foo = 12
Thread 4: x = 13, foo = 13
Thread 3: x = 14, foo = 14
```

În thread-ul 1, între cele două `printf()`-uri, valoarea lui `foo` s-a
schimbat cumva din `10` în `11`, deși e clar că nu există nicio
incrementare între `printf()`-uri!

A fost un alt thread care s-a strecurat acolo (probabil thread-ul 0, după
cum arată) și a incrementat valoarea lui `foo` pe la spatele thread-ului
1!

Hai să rezolvăm problema asta în două feluri diferite. (Dacă vrei ca toate
thread-urile să partajeze variabila *și* să nu se calce pe bătături, va
trebui să citești mai departe, până la secțiunea despre
[mutex](#397-mutexes).)

### 39.6.1 Clasa de stocare `_Thread_local` {#3961-_thread_local-storage-class}

Înainte de toate, hai să ne uităm la calea ușoară de a ocoli problema:
clasa de stocare `_Thread_local`.

Practic o să trântim asta în fața variabilei noastre `static` cu domeniu
de vizibilitate de bloc și lucrurile vor merge! Îi spune lui C că fiecare
thread trebuie să aibă propria versiune a acestei variabile, așa că
niciunul nu-l mai calcă pe celălalt pe bătături.

Header-ul `<threads.h>` definește
`thread_local` ca alias pentru `_Thread_local`, ca să nu arate codul tău
chiar atât de urât.

Hai să luăm exemplul de dinainte și să facem din `foo` o variabilă
`thread_local`, ca să nu mai partajăm datele alea.

```c numbers=5
int run(void *arg)
{
    int n = *(int*)arg;  // Thread number for humans to differentiate

    free(arg);

    thread_local static int foo = 10;  // <-- No longer shared!!
```

Iar la rulare obținem:

```text
Thread 0: x = 10, foo = 10
Thread 1: x = 10, foo = 10
Thread 2: x = 10, foo = 10
Thread 4: x = 10, foo = 10
Thread 3: x = 10, foo = 10
```

Gata cu problemele ciudate!

Un lucru: dacă o variabilă `thread_local` are domeniu de vizibilitate de
bloc, **trebuie** să fie `static`. Așa sunt regulile. (Dar e în regulă,
pentru că variabilele non-`static` sunt deja separate pe fiecare thread,
din moment ce fiecare thread are propriile variabile non-`static`.)

Am cam mințit acolo: variabilele `thread_local` cu domeniu de vizibilitate
de bloc pot fi și `extern`.

### 39.6.2 O altă opțiune: stocare specifică thread-ului {#3962-another-option-thread-specific-storage}

Stocarea specifică thread-ului (thread-specific storage, TSS) e un alt mod
de a obține date separate pentru fiecare thread.

O funcționalitate în plus e că funcțiile astea îți permit să specifici un
destructor care va fi apelat pe date când variabila TSS e ștearsă. De
obicei destructorul ăsta e `free()`, ca să facă automat curat în datele
fiecărui thread alocate cu `malloc()`. Sau `NULL`, dacă n-ai nevoie să
distrugi nimic.

Destructorul e de tip `tss_dtor_t`, care e un
pointer către o funcție care returnează `void` și primește un `void*` ca
argument (`void*`-ul arată către datele păstrate în variabilă). Cu alte
cuvinte, e un `void (*)(void*)`, dacă asta lămurește lucrurile. Ceea ce,
recunosc, probabil nu le lămurește. Uită-te la exemplul de mai jos.

În general, `thread_local` e probabil alegerea ta de bază, dar dacă îți
place ideea de destructor, atunci poți să te folosești de ea.

Utilizarea e un pic ciudată, pentru că avem nevoie de o variabilă de tip `tss_t` care să fie în viață ca să reprezinte valoarea pentru fiecare thread.
Apoi o inițializăm cu `tss_create()`.
La final scăpăm de ea cu
`tss_delete()`. Reține că apelul `tss_delete()` nu rulează toți
destructorii – `thrd_exit()` (sau returnarea din funcția rulată) face
asta. `tss_delete()` doar eliberează memoria alocată de `tss_create()`.

Între timp, thread-urile pot apela `tss_set()`
și `tss_get()` ca să seteze și să citească valoarea.

În codul următor pregătim variabila TSS înainte de a crea thread-urile,
apoi facem curat după thread-uri.

În funcția `run()`, thread-urile fac `malloc()` pentru niște spațiu pentru
un string și păstrează pointerul ăla în variabila TSS.

Când thread-ul iese, funcția destructor (`free()` în cazul ăsta) e apelată
pentru *toate* thread-urile.

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <threads.h>

tss_t str;

void some_function(void)
{
    // Retrieve the per-thread value of this string
    char *tss_string = tss_get(str);

    // And print it
    printf("TSS string: %s\n", tss_string);
}

int run(void *arg)
{
    int serial = *(int*)arg;  // Get this thread's serial number
    free(arg);

    // malloc() space to hold the data for this thread
    char *s = malloc(64);
    sprintf(s, "thread %d! :)", serial);  // Happy little string

    // Set this TSS variable to point at the string
    tss_set(str, s);

    // Call a function that will get the variable
    some_function();

    return 0;   // Equivalent to thrd_exit(0)
}

#define THREAD_COUNT 15

int main(void)
{
    thrd_t t[THREAD_COUNT];

    // Make a new TSS variable, the free() function is the destructor
    tss_create(&str, free);

    for (int i = 0; i < THREAD_COUNT; i++) {
        int *n = malloc(sizeof *n);  // Holds a thread serial number
        *n = i;
        thrd_create(t + i, run, n);
    }

    for (int i = 0; i < THREAD_COUNT; i++) {
        thrd_join(t[i], NULL);
    }

    // All threads are done, so we're done with this
    tss_delete(str);
}
```

Încă o dată, asta e o metodă cam chinuită comparată cu `thread_local`,
așa că, dacă nu ai neapărat nevoie de funcționalitatea de destructor, eu
aș folosi-o pe aia.

## 39.7 Mutex-uri {#397-mutexes}

Dacă vrei să lași un singur thread pe rând într-o secțiune critică de cod,
poți proteja secțiunea aia cu un mutex[^7].

De exemplu, dacă am avea o variabilă `static` și am vrea s-o putem citi și
seta în două operații fără ca un alt thread să sară la mijloc și s-o
strice, am putea folosi un mutex pentru asta.

Poți să obții (acquire) un mutex sau să-l eliberezi (release). Dacă
încerci să obții mutex-ul și reușești, poți continua execuția. Dacă
încerci și nu reușești (pentru că îl ține altcineva), vei *bloca*[^8]
până când mutex-ul e eliberat.

Dacă mai multe thread-uri sunt blocate așteptând eliberarea unui mutex,
unul dintre ele va fi ales să ruleze (la întâmplare, din perspectiva
noastră), iar celelalte vor continua să doarmă.

Planul de joc e următorul: mai întâi inițializăm o variabilă mutex cu
`mtx_init()`, ca s-o pregătim de folosit.

Apoi thread-urile pot apela `mtx_lock()`
și `mtx_unlock()` ca să obțină și să elibereze
mutex-ul.

Când am terminat complet cu mutex-ul, îl putem distruge cu
`mtx_destroy()`, opusul logic al lui
`mtx_init()`.

Mai întâi, hai să ne uităm la niște cod care *nu* folosește un mutex și
încearcă să afișeze un număr de serie partajat (`static`), apoi să-l
incrementeze. Pentru că nu folosim un mutex peste citirea valorii (ca s-o
afișăm) și setarea ei (ca s-o incrementăm), thread-urile s-ar putea
încurca unele pe altele în secțiunea aia critică.

```c numbers
#include <stdio.h>
#include <threads.h>

int run(void *arg)
{
    (void)arg;

    static int serial = 0;   // Shared static variable!

    printf("Thread running! %d\n", serial);

    serial++;

    return 0;
}

#define THREAD_COUNT 10

int main(void)
{
    thrd_t t[THREAD_COUNT];

    for (int i = 0; i < THREAD_COUNT; i++) {
        thrd_create(t + i, run, NULL);
    }

    for (int i = 0; i < THREAD_COUNT; i++) {
        thrd_join(t[i], NULL);
    }
}
```

Când rulez asta, obțin ceva care arată cam așa:

```text
Thread running! 0
Thread running! 0
Thread running! 0
Thread running! 3
Thread running! 4
Thread running! 5
Thread running! 6
Thread running! 7
Thread running! 8
Thread running! 9
```

E clar că mai multe thread-uri intră acolo și rulează `printf()` înainte
ca vreunul să apuce să actualizeze variabila `serial`.

Ce vrem să facem e să împachetăm citirea variabilei și setarea ei într-o
singură bucată de cod protejată de un mutex.

Vom adăuga o variabilă nouă de tip `mtx_t`, cu domeniu de vizibilitate de fișier, care să reprezinte mutex-ul, o vom inițializa, iar apoi thread-urile
o pot bloca și debloca în funcția `run()`.

```c numbers
#include <stdio.h>
#include <threads.h>

mtx_t serial_mtx;     // <-- MUTEX VARIABLE

int run(void *arg)
{
    (void)arg;

    static int serial = 0;   // Shared static variable!

    // Acquire the mutex--all threads will block on this call until
    // they get the lock:

    mtx_lock(&serial_mtx);           // <-- ACQUIRE MUTEX

    printf("Thread running! %d\n", serial);

    serial++;

    // Done getting and setting the data, so free the lock. This will
    // unblock threads on the mtx_lock() call:

    mtx_unlock(&serial_mtx);         // <-- RELEASE MUTEX

    return 0;
}

#define THREAD_COUNT 10

int main(void)
{
    thrd_t t[THREAD_COUNT];

    // Initialize the mutex variable, indicating this is a normal
    // no-frills, mutex:

    mtx_init(&serial_mtx, mtx_plain);        // <-- CREATE MUTEX

    for (int i = 0; i < THREAD_COUNT; i++) {
        thrd_create(t + i, run, NULL);
    }

    for (int i = 0; i < THREAD_COUNT; i++) {
        thrd_join(t[i], NULL);
    }

    // Done with the mutex, destroy it:

    mtx_destroy(&serial_mtx);                // <-- DESTROY MUTEX
}
```

Vezi cum pe liniile 38 și 50 din `main()` inițializăm și distrugem
mutex-ul.

Dar fiecare thread în parte obține mutex-ul pe linia 15 și îl eliberează
pe linia 24.

Între `mtx_lock()` și `mtx_unlock()` e *secțiunea critică*, zona de cod
în care nu vrem să umble mai multe thread-uri în același timp.

Și acum obținem o ieșire corectă!

```text
Thread running! 0
Thread running! 1
Thread running! 2
Thread running! 3
Thread running! 4
Thread running! 5
Thread running! 6
Thread running! 7
Thread running! 8
Thread running! 9
```

Dacă ai nevoie de mai multe mutex-uri, nicio problemă: ai pur și simplu
mai multe variabile mutex.

Și ține minte mereu Regula Numărul Unu a Mutex-urilor Multiple: *Deblochează
mutex-urile în ordinea inversă celei în care le-ai blocat!*

### 39.7.1 Tipuri diferite de mutex {#3971-different-mutex-types}

Cum am sugerat mai devreme, avem câteva tipuri de mutex pe care le poți
crea cu `mtx_init()`. (Unele dintre tipurile astea sunt rezultatul unei
operații SAU pe biți (bitwise-OR), cum se vede în tabel.)

| Tip | Descriere |
| --- | --- |
| `mtx_plain` | Mutex obișnuit, simplu |
| `mtx_timed` | Mutex care suportă timeout-uri |
| `mtx_plain\|mtx_recursive` | Mutex recursiv |
| `mtx_timed\|mtx_recursive` | Mutex recursiv care suportă timeout-uri |

„Recursiv” înseamnă că cel care ține un lock poate apela `mtx_lock()` de
mai multe ori pe același lock. (Trebuie să-l deblocheze de tot atâtea ori
înainte ca altcineva să poată lua mutex-ul.) Asta poate ușura scrierea
codului din când în când, mai ales dacă apelezi o funcție care trebuie să
blocheze mutex-ul când tu îl ții deja.

Iar timeout-ul îi dă unui thread ocazia să *încerce* să obțină lock-ul o
vreme, dar să renunțe dacă nu-l poate obține în intervalul ăla de timp.

Pentru un mutex cu timeout, ai grijă să-l creezi cu `mtx_timed`:

```c
mtx_init(&serial_mtx, mtx_timed);
```

Iar apoi, când îl aștepți, trebuie să specifici un moment în UTC când se
va debloca[^9].

Funcția `timespec_get()` din `<time.h>` îți poate fi de ajutor aici. Îți
dă ora curentă în UTC într-un `struct timespec`, exact ce ne trebuie. De
fapt, pare să existe doar pentru scopul ăsta.

Are două câmpuri: `tv_sec` conține ora curentă în secunde de la epoch, iar
`tv_nsec` conține nanosecundele (miliardimi de secundă), ca parte
„fracționară”.

Deci poți s-o încarci cu ora curentă, apoi să aduni la ea ca să obții un
anumit timeout.

Apoi apelează `mtx_timedlock()` în loc de `mtx_lock()`. Dacă returnează
valoarea `thrd_timedout`, a expirat timpul.

```c
struct timespec timeout;

timespec_get(&timeout, TIME_UTC);  // Get current time
timeout.tv_sec += 1;               // Timeout 1 second after now

int result = mtx_timedlock(&serial_mtx, &timeout));

if (result == thrd_timedout) {
    printf("Mutex lock timed out!\n");
}
```

În rest, lock-urile cu timeout sunt la fel ca lock-urile obișnuite.

## 39.8 Variabile de condiție {#398-condition-variables}

Variabilele de condiție sunt ultima piesă din puzzle de care avem nevoie
ca să facem aplicații multithreaded performante și ca să compunem
structuri multithreaded mai complexe.

O variabilă de condiție oferă thread-urilor un mod de a se culca până
când se produce un anumit eveniment pe un alt thread.

Cu alte cuvinte, am putea avea mai multe thread-uri care abia așteaptă să
pornească, dar trebuie să aștepte până când un anumit eveniment devine
adevărat înainte să continue. Practic li se spune „stai așa!” până când
sunt anunțate.

Iar asta merge mână în mână cu mutex-urile, pentru că ce urmează să
așteptăm depinde de obicei de valoarea unor date, iar datele alea trebuie
de obicei protejate de un mutex.

E important de reținut că variabila de condiție în sine nu păstrează
nicio dată anume, din perspectiva noastră. E doar variabila prin care C
ține evidența stării de așteptare/neașteptare a unui anumit thread sau
grup de thread-uri.

Hai să scriem un program cam forțat, care citește în thread-ul principal
grupuri de câte 5 numere, unul câte unul. Apoi, după ce au fost introduse
5 numere, thread-ul copil se trezește, adună cele 5 numere și afișează
rezultatul.

Numerele vor fi păstrate într-un array global, partajat, la fel ca indexul
din array al numărului care urmează să fie introdus.

Pentru că astea sunt valori partajate, trebuie cel puțin să le ascundem în
spatele unui mutex, atât pentru thread-ul principal, cât și pentru
thread-ul copil. (Thread-ul principal va scrie date în ele, iar copilul va
citi date din ele.)

Dar nu e de ajuns. Thread-ul copil trebuie să blocheze („să doarmă”) până
când au fost citite 5 numere în array. Iar apoi thread-ul părinte trebuie
să trezească thread-ul copil, ca să-și poată face treaba.

Iar când se trezește, trebuie să țină mutex-ul ăla. Și îl va ține! Când
un thread așteaptă pe o variabilă de condiție, obține și un mutex când se
trezește.

Toate astea se petrec în jurul unei variabile suplimentare de tip `cnd_t`, care e *variabila de condiție*. Creăm variabila asta
cu funcția `cnd_init()` și o distrugem
când am terminat cu ea cu funcția
`cnd_destroy()`.

Dar cum merge toată treaba asta? Hai să ne uităm la schița a ce va face
thread-ul copil:

1.  Blochează mutex-ul cu `mtx_lock()`
2.  Dacă n-am introdus încă toate numerele, așteaptă pe variabila de
    condiție cu `cnd_wait()`
3.  Fă munca ce trebuie făcută
4.  Deblochează mutex-ul cu `mtx_unlock()`

Între timp, thread-ul principal va face asta:

1.  Blochează mutex-ul cu `mtx_lock()`
2.  Pune în array numărul tocmai citit
3.  Dacă array-ul e plin, semnalează-i copilului să se trezească cu `cnd_signal()`
4.  Deblochează mutex-ul cu `mtx_unlock()`

Dacă n-ai citit asta prea pe fugă (e în regulă – nu mă supăr), s-ar putea
să observi ceva ciudat: cum poate thread-ul principal să țină lock-ul
mutex-ului și să-i semnaleze copilului, dacă copilul trebuie să țină
lock-ul mutex-ului ca să aștepte semnalul? Nu pot ține amândoi lock-ul!

Și chiar nu-l țin! Există niște magie în culise la variabilele de
condiție: când faci `cnd_wait()`, se eliberează mutex-ul pe care îl
specifici, iar thread-ul se culcă. Iar când cineva îi semnalează thread-ului
ăluia să se trezească, el obține din nou lock-ul ca și cum nimic nu s-ar fi
întâmplat.

E un pic diferit pe partea de `cnd_signal()`. Ea nu face nimic cu
mutex-ul. Thread-ul care semnalează trebuie totuși să elibereze manual
mutex-ul înainte ca thread-urile care așteaptă să se poată trezi.

Încă un lucru despre `cnd_wait()`. Probabil vei apela `cnd_wait()` dacă o
anumită condiție[^10] nu e încă îndeplinită (de exemplu, în cazul ăsta, dacă nu au fost
introduse încă toate numerele). Treaba e așa: condiția asta trebuie pusă
într-o buclă `while`, nu într-o instrucțiune `if`. De ce?

Din cauza unui fenomen misterios numit *trezire falsă* (spurious wakeup). Uneori, în unele
implementări, un thread poate fi trezit din somnul unui `cnd_wait()`
aparent *fără niciun motiv*. *\[muzica din X-Files\]*[^11]. Așa că trebuie
să verificăm dacă condiția de care avem nevoie e chiar încă îndeplinită
când ne trezim. Iar dacă nu e, înapoi la culcare!

Așa că hai să ne apucăm de treabă! Începem cu thread-ul principal:

- Thread-ul principal va pregăti mutex-ul și variabila de condiție și va
  porni thread-ul copil.

- Apoi, într-o buclă infinită, va primi numere ca input de la consolă.

- Va obține și mutex-ul ca să pună numărul introdus într-un array
  global.

- Când array-ul are 5 numere în el, thread-ul principal îi va semnala
  thread-ului copil că e timpul să se trezească și să-și facă treaba.

- Apoi thread-ul principal va debloca mutex-ul și se va întoarce la citirea
  următorului număr de la consolă.

Între timp, thread-ul copil și-a văzut de propriile năzbâtii:

- Thread-ul copil pune mâna pe mutex

- Cât timp condiția nu e îndeplinită (adică cât timp array-ul partajat nu
  are încă 5 numere în el), thread-ul copil doarme, așteptând pe variabila
  de condiție. Când așteaptă, deblochează implicit mutex-ul.

- Odată ce thread-ul principal îi semnalează thread-ului copil să se
  trezească, acesta se trezește ca să facă munca și primește înapoi
  lock-ul mutex-ului.

- Thread-ul copil adună numerele și resetează variabila care e indexul în
  array.

- Apoi eliberează mutex-ul și rulează din nou, într-o buclă infinită.

Și iată codul! Studiază-l un pic, ca să vezi unde sunt tratate toate
bucățile de mai sus:

```c numbers
#include <stdio.h>
#include <threads.h>

#define VALUE_COUNT_MAX 5

int value[VALUE_COUNT_MAX];  // Shared global
int value_count = 0;   // Shared global, too

mtx_t value_mtx;   // Mutex around value
cnd_t value_cnd;   // Condition variable on value

int run(void *arg)
{
    (void)arg;

    for (;;) {
        mtx_lock(&value_mtx);      // <-- GRAB THE MUTEX

        while (value_count < VALUE_COUNT_MAX) {
            printf("Thread: is waiting\n");
            cnd_wait(&value_cnd, &value_mtx);  // <-- CONDITION WAIT
        }

        printf("Thread: is awake!\n");

        int t = 0;

        // Add everything up
        for (int i = 0; i < VALUE_COUNT_MAX; i++)
            t += value[i];

        printf("Thread: total is %d\n", t);

        // Reset input index for main thread
        value_count = 0;

        mtx_unlock(&value_mtx);   // <-- MUTEX UNLOCK
    }

    return 0;
}

int main(void)
{
    thrd_t t;

    // Spawn a new thread

    thrd_create(&t, run, NULL);
    thrd_detach(t);

    // Set up the mutex and condition variable

    mtx_init(&value_mtx, mtx_plain);
    cnd_init(&value_cnd);

    for (;;) {
        int n;

        scanf("%d", &n);

        mtx_lock(&value_mtx);    // <-- LOCK MUTEX

        value[value_count++] = n;

        if (value_count == VALUE_COUNT_MAX) {
            printf("Main: signaling thread\n");
            cnd_signal(&value_cnd);  // <-- SIGNAL CONDITION
        }

        mtx_unlock(&value_mtx);  // <-- UNLOCK MUTEX
    }

    // Clean up (I know that's an infinite loop above here, but I
    // want to at least pretend to be proper):

    mtx_destroy(&value_mtx);
    cnd_destroy(&value_cnd);
}
```

Și iată un exemplu de ieșire (numerele singure pe linii sunt input-ul
meu):

```text
Thread: is waiting
1
1
1
1
1
Main: signaling thread
Thread: is awake!
Thread: total is 5
Thread: is waiting
2
8
5
9
0
Main: signaling thread
Thread: is awake!
Thread: total is 24
Thread: is waiting
```

E o folosire obișnuită a variabilelor de condiție în situații
producător-consumator ca asta. Dacă n-am avea un mod de a culca thread-ul
copil cât timp așteaptă îndeplinirea unei condiții, ar fi forțat să facă
polling, ceea ce e o mare risipă de CPU.

### 39.8.1 Așteptare pe condiție cu timeout {#3981-timed-condition-wait}

Există o variantă a lui `cnd_wait()` care îți permite să specifici un
timeout, ca să poți înceta să aștepți.

Pentru că thread-ul copil trebuie să blocheze din nou mutex-ul, asta nu
înseamnă neapărat că vei reveni la viață în clipa în care expiră timpul;
tot trebuie să aștepți ca celelalte thread-uri să elibereze mutex-ul.

Dar înseamnă că nu vei aștepta până se produce `cnd_signal()`.

Ca să meargă asta, apelează
`cnd_timedwait()` în loc de `cnd_wait()`. Dacă returnează valoarea
`thrd_timedout`, a expirat timpul.

Momentul de timp e un moment absolut în UTC, nu un interval de acum
încolo. Din fericire, funcția `timespec_get()`
din `<time.h>` pare făcută pe comandă exact pentru cazul ăsta.

```c
struct timespec timeout;

timespec_get(&timeout, TIME_UTC);  // Get current time
timeout.tv_sec += 1;               // Timeout 1 second after now

int result = cnd_timedwait(&condition, &mutex, &timeout));

if (result == thrd_timedout) {
    printf("Condition variable timed out!\n");
}
```

### 39.8.2 Broadcast: trezește toate thread-urile care așteaptă {#3982-broadcast-wake-up-all-waiting-threads}

`cnd_signal()` trezește un singur thread ca să-și continue treaba. În
funcție de cum ți-ai construit logica, s-ar putea să aibă sens să trezești
mai mult de un thread ca să continue odată ce condiția e îndeplinită.

Bineînțeles, doar unul dintre ele poate pune mâna pe mutex, dar dacă ai o
situație în care:

- Thread-ul proaspăt trezit e responsabil să-l trezească pe următorul,
  și –

- Există o șansă ca condiția buclei pentru trezirile false să-l
  împiedice să facă asta, atunci –

vei vrea să trimiți trezirea tuturor (broadcast), ca să fii sigur că
măcar unul dintre thread-uri iese din bucla aia ca să-l pornească pe
următorul.

Cum, te întrebi?

Pur și simplu folosește `cnd_broadcast()` în loc de `cnd_signal()`. Exact
aceeași utilizare, doar că `cnd_broadcast()` trezește **toate**
thread-urile adormite care așteptau pe variabila de condiție respectivă.

## 39.9 Rularea unei funcții o singură dată {#399-running-a-function-one-time}

Să zicem că ai o funcție care *ar putea* fi rulată de multe thread-uri,
dar nu știi când, și nu merită să scrii toată logica aia.

Există o scăpare: folosește `call_once()`.
O grămadă de thread-uri ar putea încerca să ruleze funcția, dar doar
primul contează[^12]

Ca să lucrezi cu asta, ai nevoie de o variabilă flag specială, pe care o
declari ca să ții evidența dacă lucrul ăla a fost rulat sau nu. Și ai
nevoie de o funcție de rulat, care nu primește parametri și nu returnează
nicio valoare.

```c
once_flag of = ONCE_FLAG_INIT;  // Initialize it like this

void run_once_function(void)
{
    printf("I'll only run once!\n");
}

int run(void *arg)
{
    (void)arg;

    call_once(&of, run_once_function);

    // ...
```

În exemplul ăsta, oricâte thread-uri ar ajunge la funcția `run()`,
`run_once_function()` va fi apelată o singură dată.

[^1]: <https://en.wikipedia.org/wiki/POSIX_Threads>

[^2]: Eu personal sunt mai degrabă fan al abordării shared-nothing (fără
    nimic partajat), iar abilitățile mele cu constructele clasice de
    multithreading sunt ruginite, ca să zic așa.

[^3]: Da, `pthreads` cu
    „`p`”. Vine de la POSIX threads, o bibliotecă din care C11 a împrumutat
    din belșug pentru implementarea lui de thread-uri.

[^4]: Conform §7.1.4¶5.

[^5]: Doar dacă nu faci `thrd_detach()`. Mai multe despre asta
    mai încolo.

[^6]: Deși nu cred că
    sunt obligate să fie. Doar că thread-urile nu par să fie replanificate
    până la un apel de sistem, cum s-ar putea întâmpla la un `printf()`… de
    aceea am pus `printf()`-ul acolo.

[^7]: Prescurtare de la
    „mutual exclusion” (excludere reciprocă), adică un „lock” pe o secțiune de cod pe care doar un
    singur thread are voie s-o execute.

[^8]: Adică procesul tău
    se va culca.

[^9]: Poate te așteptai să fie „timp de acum încolo”, dar așa ți-ar
    plăcea ție, nu?

[^10]: Și de aceea se numesc *variabile
    de condiție*!

[^11]: Nu zic că sunt
    extratereștrii… dar sunt extratereștrii. OK, de fapt e mai probabil ca
    un alt thread să fi fost trezit și să fi ajuns primul la treabă.

[^12]: Supraviețuirea celui mai adaptat! Nu? Recunosc că de fapt nu
    seamănă deloc cu asta.
