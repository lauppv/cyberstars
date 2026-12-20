# 4 Semnale, partea a II-a {#4-signals-part-ii}

În secțiunea asta a ghidului, o să vedem cum să blochezi semnale și
câteva bune practici pentru a scrie funcții handler de semnal fără să
intri în belele serioase. Dar mai întâi, hai să vedem niște detalii
diabolice.

## 4.1 Cazuri limită {#41-edge-cases}

Hai să vorbim despre chestii ciudate.

Ce se întâmplă dacă handler-ul tău de semnal rulează și mai sosește un
semnal? Cum e și normal, implicit, al doilea semnal e amânat până după
ce se termină handler-ul de semnal[^1].

Bine, atunci... Ce se întâmplă dacă există deja un semnal amânat și mai
sosește unul? În cazul ăsta, cele două semnale sunt contopite într-unul
singur și doar unul o să ajungă! Dacă primești un semnal, poți fi sigur
că a fost ridicat o dată sau de mai multe ori înainte ca handler-ul tău
să-l vadă.

Așa că nu te aștepta la o *numărătoare*. Când e apelat handler-ul tău,
singurul lucru de care poți fi sigur e că semnalul a fost ridicat cel
puțin o dată.

Acum înapoi la partea distractivă.

## 4.2 Blocarea semnalelor {#42-blocking-signals}

Poți bloca sosirea semnalelor. Asta nu aruncă semnalul; doar îl ține
pe loc o vreme. Dacă blochezi un semnal și el sosește, nu se întâmplă
nimic... până când îl deblochezi, și atunci sosește imediat.

Faci asta cu apelul `sigprocmask()`[^2]. El modifică tabela, ținută
pentru fiecare proces, cu semnalele blocate.

Uite prototipul:

```c
#include <signal.h>

int sigprocmask(int how, const sigset_t *restrict set,
                sigset_t *restrict oset);
```

Arată cam încâlcit, dar `how` spune „blochează sau deblochează”. Iar
`set` e setul de semnale de blocat. În fine, `oset` e setul *anterior*
de semnale blocate, ca să poți reveni la el mai târziu. Poți pune
`oset` pe `NULL` dacă nu te interesează setul anterior.

Câmpul `how` poate primi trei valori uimitoare:

| `how` | Descriere |
| --- | --- |
| `SIG_BLOCK` | Adaugă semnale la lista curentă de semnale blocate. |
| `SIG_UNBLOCK` | Scoate semnale din lista curentă de semnale blocate. |
| `SIG_SETMASK` | Face lista curentă de semnale blocate exact asta. |

Hai să-l încercăm în demo-ul ăsta, [`sigblock.c`](https://beej.us/guide/bgipc/source/examples/sigblock.c)[^3]:

```c numbers
#include <stdio.h>
#include <unistd.h>
#include <signal.h>

int main(void)
{
    sigset_t mask, oldmask;

    // Make a set with SIGINT in it
    sigemptyset(&mask);
    sigaddset(&mask, SIGINT);

    // Block everything in that set
    sigprocmask(SIG_BLOCK, &mask, &oldmask);

    // SIGINT is blocked for now!
    puts("Try to ^C out of here! You can't for 5 seconds!");
    sleep(5);

    // Back to how it was before, presumably without blocking SIGINT
    puts("Ok, now you can.");
    sigprocmask(SIG_SETMASK, &oldmask, NULL);

    puts("If you hit ^C, this won't print.");
}
```

Dacă apeși `CTRL-C` în timpul lui `sleep()`, o să vezi că programul nu
e întrerupt. Generezi `SIGINT`-uri, dar sunt blocate. Și o să fie
livrate imediat ce sunt deblocate, ceea ce se întâmplă cu
`sigprocmask(SIG_SETMASK...` de pe linia 22.

Și pentru că sunt deblocate și folosim handler-ul implicit (care iese),
procesul o să iasă imediat după ce le deblocăm, **înainte** de ultimul
`puts()`.

## 4.3 Bune practici pentru funcțiile handler de semnal {#43-signal-handler-function-practices}

Pentru că funcțiile handler de semnal sunt atât de limitate, tiparul
general care le place programatorilor e ca handler-ul de semnal să nu
facă de fapt nimic altceva decât să anunțe codul principal că s-a
întâmplat, și atât.

Hai să ne uităm la o variantă a unui exemplu de mai devreme. Atenție, așa
**nu** trebuie să scrii codul ăsta.

```c
volatile sig_atomic_t signal_happened;

void handler(int sig)
{
    signal_happened = 1;
}

int main(void)
{
    // ... signal setup ...

    while (!signal_happened) { /* spin */ }

    puts("Signal happened!");
    signal_happened = 0;

    // ... etc. ...
}
```

Nu vrei să faci asta, pentru că doar se învârte pe loc și mănâncă CPU
de parcă n-ar mai fi zi de mâine, în timp ce așteaptă semnalul. Dar e un
exemplu de bază al tiparului general. Trebuie doar să scăpăm de
așteptarea activă (spin-wait).

Asta înseamnă că o să adormim cumva procesul principal, de exemplu:

```c
while (!signal_happened) { sleep(1000000); }
```

Așa e mai bine! Presupunând că n-ai pus `SA_RESTART`, `sleep()` o să
eșueze cu `EINTR` în clipa în care e ridicat semnalul și o să ieși din
buclă. Sigur, se trezește să verifice o dată la unsprezece zile și
jumătate, și asta consumă puțin CPU, dar pot trăi cu asta.

Și, cum am văzut înainte, partea grozavă aici e că handler-ul de semnal
n-a făcut nimic altceva decât o scriere atomică într-o variabilă
globală. Restul e tratat curat de program, așa că nu trebuie să ne facem
griji pentru scrieri care nu sunt atomice sau pentru condiții de cursă.

Dar programul ăla e atât de *plictisitor*! Nu face nimic!

Ce facem dacă vrem ca aplicația noastră să facă lucruri **și** să
trateze semnale? Uau, nu o lua razna.

Ei bine, ghici ce! Avem opțiuni. O să dau două aici și poți folosi
oricare se potrivește. Amândouă presupun că folosești ceva gen
`select()` sau `poll()` ca să tratezi evenimente de I/O asincrone și că
asta e ce conduce programul tău. Sau, măcar, presupun că îți poți
adapta codul să facă asta.

Iar dacă ai nevoie de o reîmprospătare, vezi [*Beej’s Guide to Network
Programming*](https://beej.us/guide/bgnet/)[^4] (ghidul lui Beej despre
programarea în rețea), în special secțiunile
despre
[`poll()`](https://beej.us/guide/bgnet/html/split/slightly-advanced-techniques.html#poll)[^5]
și
[`select()`](https://beej.us/guide/bgnet/html/split/slightly-advanced-techniques.html#select)[^6].

### 4.3.1 Folosind un pipe {#431-using-a-pipe}

Dacă folosești deja `select()` sau `poll()` ca să aștepți evenimente,
abordarea asta poate fi foarte la îndemână pentru tine.

Ideea e că o să faci un pipe. Procesul principal adaugă capătul de
citire al pipe-ului în setul de file descriptori pe care îi așteaptă cu
`select()` sau `poll()`.

Apoi, când sosește un semnal, handler-ul de semnal scrie un
identificator simplu în pipe. Atunci procesul principal o să se întoarcă
din `select()` sau `poll()` și poți vedea ce e în pipe. Identificatorul
îți spune ce semnal a fost tratat.

Uite o bucată din programul demonstrativ [`pipesig.c`](https://beej.us/guide/bgipc/source/examples/pipesig.c)[^7].
Așteaptă text de la `stdin` și, în același timp, așteaptă să sosească
informații pe pipe. (În cazul ăsta, o să folosim `poll()`, dar `select()`
ar merge la fel de bine.) Pornește un proces în fundal care ridică
`SIGUSR1` în procesul părinte la fiecare câteva secunde.

```c
int pipefd[2];

void handler(int sig)
{
    (void)sig;
    write(pipefd[1], "1", 1);
}
```

Asta e tot handler-ul de semnal! Doar pune un `1` ASCII în pipe.
Sfârșit.

Hai să vedem cum e tratat (codul a fost simplificat aici în text; uită-te
la sursa completă ca să vezi cum merge):

```c
struct pollfd pollfds[2] = {
    { .fd=0, .events=POLLIN },
    { .fd=pipefd[0], .events=POLLIN },
};

st = poll(pollfds, 2, 0);

// ...

if ((pollfds[0].revents & POLLIN)) {
    if (fgets(line, sizeof line, stdin) == NULL) return;

    int len = strlen(line);
    if (line[len-1] == '\n') line[len-1] = '\0';

    if (strcmp(line, "quit") == 0) return;

    printf("You entered: \"%s\"\n", line);
}

else if ((pollfds[1].revents & POLLIN)) {
    char sigdata[1024];

    int count = read(pipefd[0], sigdata, sizeof sigdata);

    for (int i = 0; i < count; i++)
        if (sigdata[i] == '1')
            printf("SIGUSR1 occurred\n");
}
```

Acolo ne pregătim array-ul `pollfds` ca să urmărească file descriptorul
`0` (intrarea standard, probabil de la tastatură) și file descriptorul
`pipefd[0]`, capătul de citire al pipe-ului.

Dacă primim ceva de la `stdin`, îl tratăm afișându-l. Dacă primim ceva
pe pipe, verificăm identificatorul și afișăm ce s-a întâmplat. (Clar am
niște probleme aici dacă se întâmplă mai mult de 1024 de semnale înainte
să mă trezesc să tratez `poll()`-ul, dar repararea asta rămâne ca
exercițiu pentru tine și mediul tău de calcul de înaltă performanță.)

Uite niște output dintr-o rulare de probă:

```text
Enter lines of text, or "quit" to quit.
hi
You entered: "hi"
SIGUSR1 occurred
This is a long lSIGUSR1 occurred
ine of text
You entered: "This is a long line of text"
SIGUSR1 occurred
quit
Quitting, sending SIGTERM to child
```

E destul de simplu. Da, handler-ul de semnal apelează `write()` și
folosește un descriptor de pipe global care nu e atomic, dar punem
descriptorul de pipe doar la începutul rulării, înainte să fie instalat
handler-ul de semnal. Și nu-l mai modificăm după aia. Așa că avem o
siguranță relativă.

### 4.3.2 Folosind `pselect()` {#432-using-pselect}

Dacă folosești deja `select()`, asta ar putea fi o cale și mai curată
decât pipe-urile de a anunța procesul că a apărut un semnal.

Un hacker Unix isteț s-a trezit gândindu-se așa: ce-ar fi dacă ar exista
o versiune de `select()` care s-ar putea trezi când e ridicat unul
dintr-un anumit set de semnale? Și ar putea face asta pe lângă toată
urmărirea file descriptorilor pe care o face de obicei?

Și așa au făcut-o.

```c
#include <sys/select.h>

int pselect(int nfds,
            fd_set *restrict readfds,
            fd_set *restrict writefds,
            fd_set *restrict errorfds,
            const struct timespec *restrict timeout,
            const sigset_t *restrict sigmask);
```

Arată ca `select()`, nu? Singurele diferențe sunt:

- Timeout-ul e un `struct timespec` în loc de un `struct timeval`.
- Avem `sigmask`-ul ăla ca ultim parametru.

Pentru demo, o să lăsăm `timeout` pe `NULL`, ca să nu expire niciodată,
dar ai putea absolut să-l adaugi dacă vrei.

Iar `sigmask` ar trebui să conțină un set de semnale care să fie
blocate în timpul apelului `pselect()`... care **nu** ar trebui să
includă semnalul pe care îl tratezi!

Pare o prostie. Hai să ne uităm la abordarea generală pe care o va
folosi procesul principal:

1.  Pune handler-ul de semnal, să zicem pentru `SIGUSR1`.
2.  Blochează `SIGUSR1` cu `sigprocmask()`.
3.  Apelează `pselect()` cu un `sigmask` care **nu** include
    `SIGUSR1`.
4.  Când `pselect()` se întoarce, verifică dacă a fost din cauza unui
    semnal.

Deci, dacă `SIGUSR1` e blocat, cum trece? Asta e partea cu fasolea
fermecată (magic beans).

`pselect()` ia `sigmask`-ul pe care i-l dai și îl face masca de semnale
a procesului. Să zicem că îi dai un set gol. În cazul ăsta, niciun
semnal n-ar fi blocat și ar trece toate. Așa că, cât timp ești în
apelul `pselect()`, `SIGUSR1` nu e blocat și poate funcționa.

Iar apoi (pentru cealaltă parte cu fasolea fermecată), după ce sosește
semnalul, `pselect()` *pune la loc* masca de semnale a procesului cum
era înainte.

Rezultatul practic al tuturor astora e că procesul tău are `SIGUSR1`
blocat peste tot, *în afară de* momentul în care e apelat `pselect()`!
Asta îți dă control central asupra momentului în care tratezi semnalele
și asupra a ce faci.

Pseudocodul pentru `pselect()` arată cam așa:

```python
pselect(readset, timeout, sigmask):
    sigprocmask(SIG_SETMASK, sigmask, oldmask);
    select(readset, timeout)
    sigprocmask(SIG_SETMASK, oldmask, NULL);
```

Partea esențială e că, fiind un apel de sistem, toate astea se întâmplă
atomic din perspectiva noastră. N-am putea scrie asta în spațiul utilizatorului (user space) fără
să fie plin de condiții de cursă.

Hai să ne uităm la exemplul [`pselect.c`](https://beej.us/guide/bgipc/source/examples/pselect.c)[^8], care e
exact ca exemplul cu `poll()` de mai sus, doar că folosește
`pselect()`. Uite handler-ul.

```c
volatile sig_atomic_t sigusr1_happened;

void handler(int sig)
{
    sigusr1_happened = 1;
}
```

Din nou, scurt și la obiect. Doar punem un flag global atomic care
arată că a apărut semnalul. Hai să ne uităm în bucata principală de cod
(din nou, scurtată):

```c
sigset_t mask, oldmask;
sigemptyset(&mask);
sigaddset(&mask, SIGUSR1);
sigprocmask(SIG_BLOCK, &mask, &oldmask);

// ...

FD_ZERO(&readfds);
FD_SET(0, &readfds);
st = pselect(1, &readfds, NULL, NULL, NULL, &oldmask);

if (st == -1 && errno == EINTR) {
    if (sigusr1_happened) {
        sigusr1_happened = 0;
        printf("SIGUSR1 occurred\n");
    }

} else if (st > 0 && FD_ISSET(0, &readfds)) {
    if (fgets(line, sizeof line, stdin) == NULL)
        return;

    int len = strlen(line);
    if (line[len-1] == '\n') line[len-1] = '\0';

    if (strcmp(line, "quit") == 0)
        return;

    printf("You entered: \"%s\"\n", line);
}
```

Câteva lucruri de despachetat aici.

- Facem o nouă `mask` cu `SIGUSR1` în ea și blocăm semnalul ăsta.
- Păstrăm masca veche (care în cazul ăsta e un set gol) și o s-o
  folosim ca set de blocat cu `pselect()`.
- Adăugăm file descriptorul `0` (`stdin`) în `readfds`, ca `pselect()`
  să se întoarcă dacă tastăm ceva.
- Apelăm `pselect()`.
- Dacă returnează `-1` și `errno` e `EINTR`, înseamnă că `pselect()` a
  fost întrerupt de un semnal! Atunci verificăm variabila globală ca să
  vedem dacă a fost semnalul nostru.
- Dacă returnează o valoare pozitivă (`0` ar însemna timeout), trebuie
  să fie unul dintre file descriptorii noștri. Verificăm dacă e file
  descriptorul `0` (`stdin`) și, dacă e, citim datele cu `fgets()`.

Așa că, din nou, avem tratarea semnalelor afară, în bucla principală,
unde e sub controlul nostru și nu trebuie să ne batem capul cu probleme
urâte de concurență.

Chestia aia cu `oldmask` e destul de ciudată. Făcând așa, practic îi
spunem lui `pselect()` că vrem să fim anunțați doar când sosește
`SIGUSR1`, nu alt semnal. Blocăm tot ce era deja blocat înainte să
adăugăm `SIGUSR1` în set. (Ceea ce, în cazul ăsta, nu era niciun alt
semnal, așa că `oldmask` e un set gol.)

## 4.4 Concluzie {#44-conclusion}

Cam asta a fost. Câteva dintre tehnicile trăsnite pe care le avem ca să
ne descurcăm cum trebuie cu semnalele POSIX. Ce reții în mare: poți
trata tot felul de semnale și le poți bloca livrarea. De asemenea, ar
trebui să modifici variabile globale în handler-ul de semnal doar dacă
sunt atomice. Iar dacă variabilele globale sunt scrise oriunde cât timp
handler-ul e armat, ar trebui să fie și ele atomice.

Și că, dacă vrei să tratezi semnalele cum trebuie, de ele chiar ar
trebui să te ocupi în bucla principală, în afară de cazul în care doar
le ignori. Și poți folosi pipe-uri sau `pselect()` ca să te ajute la
asta.

Scrie cod în siguranță și ai grijă la dragoni!

[^1]: Poți schimba asta cu `SA_NODEFER` în `sa_flags`, dar ăsta e un drum
    sigur spre nebunie.

[^2]: Dacă folosești thread-uri POSIX, folosește în schimb echivalentul
    `pthread_sigmask()`, ca să faci asta pentru fiecare thread în parte.

[^3]: <https://beej.us/guide/bgipc/source/examples/sigblock.c>

[^4]: <https://beej.us/guide/bgnet/>

[^5]: <https://beej.us/guide/bgnet/html/split/slightly-advanced-techniques.html#poll>

[^6]: <https://beej.us/guide/bgnet/html/split/slightly-advanced-techniques.html#select>

[^7]: <https://beej.us/guide/bgipc/source/examples/pipesig.c>

[^8]: <https://beej.us/guide/bgipc/source/examples/pselect.c>
