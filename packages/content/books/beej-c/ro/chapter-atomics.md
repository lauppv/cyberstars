# 40 Atomice {#40-atomics}

> *„Au încercat și au dat greș, toți?”*  
> *„A, nu.” Ea clătină din cap. „Au încercat și au murit.”*
>
> —Paul Atreides și Reverenda Maică Gaius Helen Mohiam, *Dune*

Ăsta e unul dintre aspectele mai dificile ale multithreading-ului în C.
Dar o să încercăm s-o luăm ușor.

În mare, o să vorbesc despre folosirile mai directe ale variabilelor
atomice, ce sunt, cum funcționează etc. Și o să pomenesc unele dintre
drumurile nebunește de complexe care îți stau la dispoziție.

Dar n-o să merg pe drumurile alea. Nu doar că abia dacă sunt calificat să
scriu despre ele, dar îmi închipui că, dacă știi că ai nevoie de ele, știi
deja mai multe decât mine.

Dar sunt niște chestii ciudate pe aici chiar și la elementele de bază. Așa
că puneți-vă centurile, toată lumea, că Kansasul zice pa-pa.

## 40.1 Cum verifici suportul pentru atomice {#401-testing-for-atomic-support}

Atomicele sunt o funcționalitate opțională. Există un macro
`__STDC_NO_ATOMICS__` care e `1` dacă *nu* ai atomice.

Macro-ul ăsta s-ar putea să nu existe înainte de C11, așa că ar trebui să
verificăm versiunea limbajului cu `__STDC_VERSION__`[^1].

```c
#if __STDC_VERSION__ < 201112L || __STDC_NO_ATOMICS__ == 1
#define HAS_ATOMICS 0
#else
#define HAS_ATOMICS 1
#endif
```

Dacă testele astea trec, atunci poți include liniștit `<stdatomic.h>`,
header-ul pe care se bazează restul capitolului. Dar dacă nu există suport
pentru atomice, s-ar putea ca header-ul ăsta nici măcar să nu existe.

Pe unele sisteme, s-ar putea să trebuiască să adaugi `-latomic` la
sfârșitul liniei de comandă de compilare ca să folosești funcțiile din
fișierul header.

## 40.2 Variabile atomice {#402-atomic-variables}

Iată o *parte* din felul în care funcționează variabilele atomice:

Dacă ai o variabilă atomică partajată și scrii în ea dintr-un thread,
scrierea aia va fi *totul-sau-nimic* într-un alt thread.

Adică celălalt thread va vedea întreaga scriere a unei valori de, să
zicem, 32 de biți. Nu jumătate din ea. Nu există niciun mod ca un thread
să întrerupă un alt thread care e la *mijlocul* unei scrieri atomice pe
mai mulți bytes.

E aproape ca și cum ar exista un mic lock în jurul citirii și setării
variabilei ăleia. (Și *s-ar putea* să existe! Vezi [Variabile atomice
lock-free](#409-lock-free-atomic-variables), mai jos.)

Și, apropo de asta, poți să scapi fără să folosești vreodată atomice dacă
folosești mutex-uri ca să-ți blochezi secțiunile critice. Doar că există o
categorie de *structuri de date lock-free* (fără lock) care le permit
mereu celorlalte thread-uri să avanseze, în loc să fie blocate de un
mutex… dar astea sunt greu de construit corect de la zero și sunt unul
dintre lucrurile care depășesc scopul ghidului, din păcate.

Asta e doar o parte din poveste. Dar e partea cu care o să începem.

Înainte să mergem mai departe, cum declari o variabilă ca fiind atomică?

Mai întâi, include `<stdatomic.h>`.

Asta ne dă tipuri precum `atomic_int`.

Iar apoi putem pur și simplu să declarăm variabile de tipul ăla.

Dar hai să facem o demonstrație în care avem două thread-uri. Primul
rulează o vreme, apoi setează o variabilă la o anumită valoare, apoi iese.
Celălalt rulează până când vede că valoarea aia a fost setată, apoi iese.

```c numbers
#include <stdio.h>
#include <threads.h>
#include <stdatomic.h>

atomic_int x;   // THE POWER OF ATOMICS! BWHAHAHA!

int thread1(void *arg)
{
    (void)arg;

    printf("Thread 1: Sleeping for 1.5 seconds\n");
    thrd_sleep(&(struct timespec){.tv_sec=1, .tv_nsec=500000000}, NULL);

    printf("Thread 1: Setting x to 3490\n");
    x = 3490;

    printf("Thread 1: Exiting\n");
    return 0;
}

int thread2(void *arg)
{
    (void)arg;

    printf("Thread 2: Waiting for 3490\n");
    while (x != 3490) {}  // spin here

    printf("Thread 2: Got 3490--exiting!\n");
    return 0;
}

int main(void)
{
    x = 0;

    thrd_t t1, t2;

    thrd_create(&t1, thread1, NULL);
    thrd_create(&t2, thread2, NULL);

    thrd_join(t1, NULL);
    thrd_join(t2, NULL);

    printf("Main    : Threads are done, so x better be 3490\n");
    printf("Main    : And indeed, x == %d\n", x);
}
```

Al doilea thread se învârte pe loc, uitându-se la flag și așteptând să fie
setat la valoarea `3490`. Iar primul face asta.

Și obțin ieșirea asta:

```text
Thread 1: Sleeping for 1.5 seconds
Thread 2: Waiting for 3490
Thread 1: Setting x to 3490
Thread 1: Exiting
Thread 2: Got 3490--exiting!
Main    : Threads are done, so x better be 3490
Main    : And indeed, x == 3490
```

Uite, mamă! Accesăm o variabilă din thread-uri diferite și nu folosim un
mutex! Și o să meargă de fiecare dată, datorită naturii atomice a
variabilelor atomice.

Poate te întrebi ce se întâmplă dacă, în schimb, ar fi un `int` obișnuit,
non-atomic. Ei bine, pe sistemul meu tot merge… doar dacă nu fac un build
optimizat, caz în care se blochează în thread-ul 2, așteptând să vadă că
s-a setat 3490[^2].

Dar ăsta e doar începutul poveștii. Partea următoare o să ceară mai multă
materie cenușie și are legătură cu ceva numit *sincronizare*.

## 40.3 Sincronizare {#403-synchronization}

Partea următoare a poveștii noastre e despre momentul în care anumite
scrieri în memorie dintr-un thread devin vizibile pentru cele dintr-un alt
thread.

Ai putea crede că e imediat, nu? Dar nu e. Pot merge prost o mulțime de
lucruri. Ciudat de prost.

Compilatorul ar fi putut rearanja accesele la memorie, așa că momentul în
care crezi că setezi o valoare față de alta s-ar putea să nu fie cel
adevărat. Și chiar dacă n-a făcut-o compilatorul, s-ar putea s-o fi făcut
CPU-ul tău din mers. Sau poate e altceva la arhitectura asta care face ca
scrierile de pe un CPU să fie întârziate înainte să fie vizibile pe altul.

Vestea bună e că putem strânge toate necazurile astea posibile într-unul
singur: accesele nesincronizate la memorie pot apărea în altă ordine, în
funcție de thread-ul care observă, ca și cum liniile de cod în sine ar fi
fost rearanjate.

Ca exemplu, ce se întâmplă mai întâi în codul următor, scrierea în `x` sau
scrierea în `y`?

```c numbers
int x, y;  // global

// ...

x = 2;
y = 3;

printf("%d %d\n", x, y);
```

Răspuns: nu știm. Compilatorul sau CPU-ul ar putea inversa pe tăcute
liniile 5 și 6 și n-am fi cu nimic mai înțelepți. Codul ar rula pe un
singur thread *ca și cum* (as-if) ar fi executat în ordinea din cod.

Într-un scenariu cu mai multe thread-uri, am putea avea ceva ca
pseudocodul ăsta:

```c numbers
int x = 0, y = 0;

thread1() {
    x = 2;
    y = 3;
}

thread2() {
    while (y != 3) {}  // spin
    printf("x is now %d\n", x);  // 2? ...or 0?
}
```

Care e ieșirea din thread-ul 2?

Ei bine, dacă lui `x` i se atribuie `2` *înainte* ca lui `y` să i se
atribuie `3`, atunci m-aș aștepta ca ieșirea să fie cea foarte rezonabilă:

```text
x is now 2 
```

Dar ceva viclean ar putea rearanja liniile 4 și 5, făcându-ne să vedem
valoarea `0` pentru `x` când o afișăm.

Cu alte cuvinte, orice pariu e anulat, dacă nu putem cumva să spunem: „Din
punctul ăsta, mă aștept ca toate scrierile anterioare dintr-un alt thread
să fie vizibile în thread-ul ăsta.”

Două thread-uri se *sincronizează* când cad de acord asupra stării
memoriei partajate. Cum am văzut, nu sunt mereu de acord cu codul. Deci
cum ajung la un acord?

Folosirea variabilelor atomice poate forța acordul[^3]. Dacă un thread scrie într-o variabilă atomică,
el spune „oricine citește variabila asta atomică în viitor va vedea și
toate modificările pe care le-am făcut în memorie (atomice sau nu) până la
variabila atomică, inclusiv”.

Sau, mai pe limba oamenilor, hai să ne așezăm la masa de conferințe și să
ne asigurăm că suntem pe aceeași lungime de undă cu privire la ce valori
au diversele bucăți de memorie partajată. Tu ești de acord că modificările
de memorie pe care le-ai făcut până la store-ul atomic, inclusiv, vor fi
vizibile pentru mine după ce fac un load al aceleiași variabile atomice.

Deci ne putem repara ușor exemplul:

```c numbers
int x = 0;
atomic int y = 0;  // Make y atomic

thread1() {
    x = 2;
    y = 3;             // Synchronize on write
}

thread2() {
    while (y != 3) {}  // Synchronize on read
    printf("x is now %d\n", x);  // 2, period.
}
```

Pentru că thread-urile se sincronizează prin `y`, toate scrierile din
thread-ul 1 care s-au întâmplat *înainte* de scrierea în `y` sunt vizibile
în thread-ul 2 *după* citirea din `y` (în bucla `while`).

E important să observăm câteva lucruri aici:

1.  Nimic nu doarme. Sincronizarea nu e o operație care blochează. Ambele
    thread-uri rulează în plină viteză până ies. Nici măcar cel blocat în
    bucla de spin nu împiedică pe nimeni altcineva să ruleze.

2.  Sincronizarea se întâmplă când un thread citește o variabilă atomică
    pe care a scris-o alt thread. Deci, când thread-ul 2 citește `y`,
    toate scrierile anterioare în memorie din thread-ul 1 (adică setarea
    lui `x`) vor fi vizibile în thread-ul 2.

3.  Observă că `x` nu e atomic. E în regulă, pentru că nu ne sincronizăm
    prin `x`, iar sincronizarea prin `y` când îl scriem în thread-ul 1
    înseamnă că toate scrierile anterioare – inclusiv `x` – din thread-ul
    1 vor deveni vizibile pentru celelalte thread-uri… dacă acele alte
    thread-uri citesc `y` ca să se sincronizeze.

Forțarea acestei sincronizări e ineficientă și poate fi mult mai lentă
decât folosirea unei variabile obișnuite. De asta nu folosim atomice decât
dacă trebuie, pentru o anumită aplicație.

Deci astea sunt elementele de bază. Hai să săpăm mai adânc.

## 40.4 Acquire și release {#404-acquire-and-release}

Și mai multă terminologie! O să merite să o înveți acum.

Când un thread citește o variabilă atomică, se spune că e o operație de
*acquire* (obținere).

Când un thread scrie o variabilă atomică, se spune că e o operație de
*release* (eliberare).

Ce sunt astea? Hai să le punem lângă termeni pe care îi știi deja când
vine vorba de variabile atomice:

**Citire = Load = Acquire**. De exemplu, când compari o variabilă atomică
sau o citești ca s-o copiezi în altă valoare.

**Scriere = Store = Release**. De exemplu, când atribui o valoare unei
variabile atomice.

Când folosești variabile atomice cu semantica asta de acquire/release, C
spune clar ce se poate întâmpla și când.

Acquire/release formează baza pentru sincronizarea despre care tocmai am
vorbit.

Când un thread face acquire pe o variabilă atomică, poate vedea valorile
setate într-un alt thread care a făcut release pe aceeași variabilă.

Cu alte cuvinte:

Când un thread citește o variabilă atomică, poate vedea valorile setate
într-un alt thread care a scris în aceeași variabilă.

Sincronizarea se întâmplă prin perechea acquire/release.

Mai multe detalii:

La citire/load/acquire pe o anumită variabilă atomică:

- Toate scrierile (atomice sau non-atomice) dintr-un alt thread care s-au
  întâmplat înainte ca acel alt thread să scrie/facă store/facă release pe
  variabila atomică asta sunt acum vizibile în thread-ul ăsta.

- Noua valoare a variabilei atomice, setată de celălalt thread, e și ea
  vizibilă în thread-ul ăsta.

- Nicio citire sau scriere a vreunei variabile/zone de memorie din
  thread-ul curent nu poate fi reordonată ca să se întâmple înainte de
  acest acquire.

- Acquire-ul se comportă ca o barieră cu sens unic când vine vorba de
  reordonarea codului; citirile și scrierile din thread-ul curent pot fi
  mutate în jos, de *dinainte* de acquire la *după* el. Dar, mai important
  pentru sincronizare, nimic nu poate fi mutat în sus, de *după* acquire
  la *înainte* de el.

La scriere/store/release pe o anumită variabilă atomică:

- Toate scrierile (atomice sau non-atomice) din thread-ul curent care
  s-au întâmplat înainte de acest release devin vizibile pentru celelalte
  thread-uri care au citit/făcut load/făcut acquire pe aceeași variabilă
  atomică.

- Valoarea scrisă în variabila atomică de acest thread e și ea vizibilă
  pentru celelalte thread-uri.

- Nicio citire sau scriere a vreunei variabile/zone de memorie din
  thread-ul curent nu poate fi reordonată ca să se întâmple după acest
  release.

- Release-ul se comportă ca o barieră cu sens unic când vine vorba de
  reordonarea codului: citirile și scrierile din thread-ul curent pot fi
  mutate în sus, de *după* release la *înainte* de el. Dar, mai important
  pentru sincronizare, nimic nu poate fi mutat în jos, de *dinainte* de
  release la *după* el.

Încă o dată, concluzia e sincronizarea memoriei de la un thread la altul.
Al doilea thread poate fi sigur că variabilele și memoria sunt scrise în
ordinea pe care a intenționat-o programatorul.

```text
int x, y, z = 0;
atomic_int a = 0;

thread1() {
    x = 10;
    y = 20;
    a = 999;  // Release
    z = 30;
}

thread2()
{
    while (a != 999) { } // Acquire

    assert(x == 10);  // never asserts, x is always 10
    assert(y == 20);  // never asserts, y is always 20

    assert(z == 0);  // might assert!!
}
```

În exemplul de mai sus, `thread2` poate fi sigur de valorile din `x` și
`y` după ce face acquire pe `a`, pentru că au fost setate înainte ca
`thread1` să facă release pe atomicul `a`.

Dar `thread2` nu poate fi sigur de valoarea lui `z`, pentru că ea s-a
întâmplat după release. Poate că atribuirea lui `z` a fost mutată înainte
de atribuirea lui `a`.

O notă importantă: release-ul unei variabile atomice nu are niciun efect
asupra acquire-urilor pe alte variabile atomice. Fiecare variabilă e
izolată de celelalte.

## 40.5 Consistență secvențială {#405-sequential-consistency}

Mai reziști? Am trecut de partea grea a folosirii mai simple a atomicelor.
Și pentru că nici măcar n-o să vorbim aici despre folosirile mai complexe,
poți să te relaxezi un pic.

*Consistența secvențială* (sequential consistency) e ceea ce se numește o
*ordonare a memoriei* (memory ordering). Există multe ordonări ale
memoriei, dar consistența secvențială e cea mai sănătoasă la cap[^4] pe care o are C de oferit. E și cea implicită.
Trebuie să te străduiești în mod special ca să folosești alte ordonări ale
memoriei.

Tot ce am discutat până acum s-a întâmplat pe tărâmul consistenței
secvențiale.

Am vorbit despre cum compilatorul sau CPU-ul pot rearanja citirile și
scrierile în memorie dintr-un singur thread, atâta timp cât respectă
regula *ca și cum* (as-if).

Și am văzut cum putem pune frână comportamentului ăstuia, sincronizându-ne
prin variabile atomice.

Hai să formalizăm doar un pic mai mult.

Dacă operațiile sunt *consistente secvențial*, înseamnă că, la sfârșitul
zilei, când totul s-a spus și s-a făcut, toate thread-urile își pot pune
picioarele pe masă, își pot deschide băutura preferată și pot cădea toate
de acord asupra ordinii în care s-au produs modificările de memorie în
timpul rulării. Iar ordinea aia e cea specificată de cod.

Niciunul n-o să spună „Dar nu s-a întâmplat *B* înainte de *A*?” dacă
ceilalți spun „Sigur *A* s-a întâmplat înainte de *B*”. Sunt toți prieteni
aici.

Mai exact, în interiorul unui thread, niciun acquire și niciun release nu
pot fi reordonate unele față de altele. Asta pe lângă regulile despre ce
alte accese la memorie pot fi reordonate în jurul lor.

Regula asta aduce un nivel suplimentar de bun-simț în succesiunea de
load-uri/acquire-uri și store-uri/release-uri atomice.

Toate celelalte ordonări ale memoriei din C presupun o relaxare a
regulilor de reordonare, fie pentru acquire-uri/release-uri, fie pentru
alte accese la memorie, atomice sau nu. Ai face asta dacă ai ști *cu
adevărat* ce faci și ai avea nevoie de câștigul de viteză. *Aici sălășluiesc
armate de dragoni…*

Mai multe despre asta mai încolo, dar deocamdată hai să rămânem la ce e
sigur și practic.

## 40.6 Atribuiri și operatori atomici {#406-atomic-assignments-and-operators}

Anumiți operatori pe variabile atomice sunt atomici. Iar alții nu sunt.

Hai să începem cu un contraexemplu:

```c
atomic_int x = 0;

thread1() {
    x = x + 3;  // NOT atomic!
}
```

Pentru că există o citire a lui `x` în partea dreaptă a atribuirii și,
practic, o scriere în stânga, astea sunt două operații. Un alt thread s-ar
putea strecura la mijloc și să te nefericească.

Dar *poți* folosi prescurtarea `+=` ca să obții o operație atomică:

```c
atomic_int x = 0;

thread1() {
    x += 3;   // ATOMIC!
}
```

În cazul ăsta, `x` va fi incrementat atomic cu `3` – niciun alt thread nu
poate sări la mijloc.

Mai exact, operatorii următori sunt operații atomice de
citire-modificare-scriere (read-modify-write) cu consistență secvențială,
așa că folosește-i fără grijă, cu bucurie. (În exemplu, `a` e atomic.)

```c
a++       a--       --a       ++a
a += b    a -= b    a *= b    a /= b    a %= b
a &= b    a |= b    a ^= b    a >>= b   a <<= b
```

## 40.7 Funcții de bibliotecă care se sincronizează automat {#407-library-functions-that-automatically-synchronize}

Până acum am vorbit despre cum te poți sincroniza cu variabile atomice,
dar se pare că există câteva funcții de bibliotecă care fac ele însele o
sincronizare limitată, în culise.

```c
call_once()      thrd_create()       thrd_join()
mtx_lock()       mtx_timedlock()     mtx_trylock()
malloc()         calloc()            realloc()
aligned_alloc()
```

**`call_once()`** – Se sincronizează cu toate apelurile ulterioare ale lui
`call_once()` pentru un anumit flag. Așa, apelurile ulterioare pot fi
sigure că, dacă un alt thread setează flag-ul, îl vor vedea.

**`thrd_create()`** – Se sincronizează cu începutul thread-ului nou.
Thread-ul nou poate fi sigur că va vedea toate scrierile în memoria
partajată făcute de thread-ul părinte înainte de apelul `thrd_create()`.

**`thrd_join()`** – Când un thread moare, se sincronizează cu funcția
asta. Thread-ul care a apelat `thrd_join()` poate fi sigur că vede toate
scrierile partajate ale răposatului thread.

**`mtx_lock()`** – Apelurile anterioare ale lui `mtx_unlock()` pe același
mutex se sincronizează cu acest apel. Ăsta e cazul care seamănă cel mai
mult cu procesul de acquire/release despre care am vorbit deja.
`mtx_unlock()` face un release pe variabila mutex, asigurând orice thread
ulterior care face un acquire cu `mtx_lock()` că poate vedea toate
modificările memoriei partajate din secțiunea critică.

**`mtx_timedlock()`** și **`mtx_trylock()`** – La fel ca în situația cu
`mtx_lock()`, dacă apelul ăsta reușește, apelurile anterioare ale lui
`mtx_unlock()` se sincronizează cu el.

**Funcțiile de memorie dinamică**: dacă aloci memorie, alocarea se
sincronizează cu eliberarea anterioară a aceleiași memorii. Iar alocările
și eliberările acelei zone de memorie se întâmplă într-o singură ordine
totală, asupra căreia pot cădea de acord toate thread-urile. *Cred* că
ideea aici e că eliberarea poate șterge zona dacă vrea, iar noi vrem să
fim siguri că o alocare ulterioară nu vede datele neșterse. Dacă e ceva
mai mult de atât, să-mi spună cineva.

## 40.8 Specificatorul și calificatorul de tip atomic {#408-atomic-type-specifier-qualifier}

Hai s-o lăsăm un pic mai moale și să vedem ce tipuri avem la dispoziție
și cum putem chiar să facem tipuri atomice noi.

Înainte de toate, hai să ne uităm la tipurile atomice predefinite și la ce
sunt ele definite cu `typedef`. (Spoiler: `_Atomic` e un calificator de
tip!)

| Tip atomic | Echivalentul scris pe larg |
| --- | --- |
| `atomic_bool` | `_Atomic _Bool` |
| `atomic_char` | `_Atomic char` |
| `atomic_schar` | `_Atomic signed char` |
| `atomic_uchar` | `_Atomic unsigned char` |
| `atomic_short` | `_Atomic short` |
| `atomic_ushort` | `_Atomic unsigned short` |
| `atomic_int` | `_Atomic int` |
| `atomic_uint` | `_Atomic unsigned int` |
| `atomic_long` | `_Atomic long` |
| `atomic_ulong` | `_Atomic unsigned long` |
| `atomic_llong` | `_Atomic long long` |
| `atomic_ullong` | `_Atomic unsigned long long` |
| `atomic_char16_t` | `_Atomic char16_t` |
| `atomic_char32_t` | `_Atomic char32_t` |
| `atomic_wchar_t` | `_Atomic wchar_t` |
| `atomic_int_least8_t` | `_Atomic int_least8_t` |
| `atomic_uint_least8_t` | `_Atomic uint_least8_t` |
| `atomic_int_least16_t` | `_Atomic int_least16_t` |
| `atomic_uint_least16_t` | `_Atomic uint_least16_t` |
| `atomic_int_least32_t` | `_Atomic int_least32_t` |
| `atomic_uint_least32_t` | `_Atomic uint_least32_t` |
| `atomic_int_least64_t` | `_Atomic int_least64_t` |
| `atomic_uint_least64_t` | `_Atomic uint_least64_t` |
| `atomic_int_fast8_t` | `_Atomic int_fast8_t` |
| `atomic_uint_fast8_t` | `_Atomic uint_fast8_t` |
| `atomic_int_fast16_t` | `_Atomic int_fast16_t` |
| `atomic_uint_fast16_t` | `_Atomic uint_fast16_t` |
| `atomic_int_fast32_t` | `_Atomic int_fast32_t` |
| `atomic_uint_fast32_t` | `_Atomic uint_fast32_t` |
| `atomic_int_fast64_t` | `_Atomic int_fast64_t` |
| `atomic_uint_fast64_t` | `_Atomic uint_fast64_t` |
| `atomic_intptr_t` | `_Atomic intptr_t` |
| `atomic_uintptr_t` | `_Atomic uintptr_t` |
| `atomic_size_t` | `_Atomic size_t` |
| `atomic_ptrdiff_t` | `_Atomic ptrdiff_t` |
| `atomic_intmax_t` | `_Atomic intmax_t` |
| `atomic_uintmax_t` | `_Atomic uintmax_t` |

Folosește-le după pofta inimii! Sunt în acord cu aliasurile atomice din
C++, dacă asta ajută.

Dar dacă vrei mai mult?

Poți face asta fie cu un calificator de tip, fie cu un specificator de tip.

Mai întâi, specificatorul! E cuvântul cheie `_Atomic` urmat de un tip între
paranteze[^5] – potrivit pentru
folosit cu `typedef`:

```c
typedef _Atomic(double) atomic_double;

atomic_double f;
```

Restricții pentru specificator: tipul pe care îl faci atomic nu poate fi
de tip array sau funcție și nici nu poate fi atomic sau calificat în alt
fel.

Apoi, calificatorul! E cuvântul cheie `_Atomic` *fără* un tip între
paranteze.

Deci astea fac lucruri asemănătoare[^6]:

```c
_Atomic(int) i;   // type specifier
_Atomic int  j;   // type qualifier
```

Treaba e că, la al doilea, poți pune și alți calificatori de tip:

```c
_Atomic volatile int k;   // qualified atomic variable
```

Restricții pentru calificator: tipul pe care îl faci atomic nu poate fi de
tip array sau funcție.

## 40.9 Variabile atomice lock-free {#409-lock-free-atomic-variables}

Arhitecturile hardware sunt limitate în privința cantității de date pe
care o pot citi și scrie atomic. Depinde de cum sunt construite. Și
variază.

Dacă folosești un tip atomic, poți fi sigur că accesele la tipul ăla vor
fi atomice… dar e o capcană: dacă hardware-ul nu poate face asta, se face
în schimb cu un lock.

Așa că accesul atomic devine lock-acces-unlock, ceea ce e destul de mai
lent și are niște implicații pentru handlerele de semnal.

[Flag-urile atomice](#4010-atomic-flags), mai jos, sunt singurul tip atomic
garantat să fie lock-free în toate implementările conforme. În lumea
obișnuită a calculatoarelor desktop/laptop, alte tipuri, mai mari, sunt
probabil lock-free.

Din fericire, avem câteva moduri de a afla dacă un anumit tip e un atomic
lock-free sau nu.

Mai întâi, niște macro-uri – pe astea le poți folosi la compilare cu
`#if`. Se aplică atât tipurilor cu semn, cât și celor fără semn.

| Tip atomic | Macro lock-free |
| --- | --- |
| `atomic_bool` | `ATOMIC_BOOL_LOCK_FREE` |
| `atomic_char` | `ATOMIC_CHAR_LOCK_FREE` |
| `atomic_char16_t` | `ATOMIC_CHAR16_T_LOCK_FREE` |
| `atomic_char32_t` | `ATOMIC_CHAR32_T_LOCK_FREE` |
| `atomic_wchar_t` | `ATOMIC_WCHAR_T_LOCK_FREE` |
| `atomic_short` | `ATOMIC_SHORT_LOCK_FREE` |
| `atomic_int` | `ATOMIC_INT_LOCK_FREE` |
| `atomic_long` | `ATOMIC_LONG_LOCK_FREE` |
| `atomic_llong` | `ATOMIC_LLONG_LOCK_FREE` |
| `atomic_intptr_t` | `ATOMIC_POINTER_LOCK_FREE` |

Interesant e că macro-urile astea pot avea *trei* valori diferite:

| Valoare | Semnificație |
| --- | --- |
| `0` | Niciodată lock-free. |
| `1` | *Uneori* lock-free. |
| `2` | Mereu lock-free. |

Stai – cum poate ceva să fie *uneori* lock-free? Asta înseamnă doar că
răspunsul nu se știe la compilare, dar s-ar putea afla mai târziu, la
rulare. Poate că răspunsul diferă în funcție de dacă rulezi codul pe
Genuine Intel sau pe AMD, sau ceva de genul ăsta[^7].

Dar poți oricând să verifici la rulare cu funcția `atomic_is_lock_free()`. Funcția asta returnează true
sau false, după cum tipul respectiv e atomic chiar acum.

Deci de ce ne pasă?

Lock-free e mai rapid, așa că poate există o problemă de viteză pe care ai
ocoli-o în alt fel în cod. Sau poate ai nevoie să folosești o variabilă
atomică într-un handler de semnal.

### 40.9.1 Handlere de semnal și atomice lock-free {#4091-signal-handlers-and-lock-free-atomics}

Dacă citești sau scrii o variabilă partajată (cu durată de stocare statică
sau `_Thread_Local`) într-un handler de semnal, e comportament nedefinit
\[stupoare!\]… Doar dacă nu faci unul dintre lucrurile următoare:

1.  Scrii într-o variabilă de tip `volatile sig_atomic_t`.

2.  Citești sau scrii o variabilă atomică lock-free.

Din câte îmi dau seama, variabilele atomice lock-free sunt unul dintre
puținele moduri prin care poți scoate portabil informații dintr-un handler
de semnal.

Specificația e un pic vagă, după cum o citesc eu, în privința ordinii
memoriei când vine vorba de acquire sau release pe variabile atomice în
handlerul de semnal. C++ spune, și are sens, că astfel de accese sunt
nesecvențiate (unsequenced) față de restul programului[^8]. La urma urmei, semnalul poate fi ridicat
oricând. Așa că presupun că și comportamentul din C e asemănător.

## 40.10 Flag-uri atomice {#4010-atomic-flags}

Există un singur tip pe care standardul garantează că va fi un atomic
lock-free: `atomic_flag`. E un tip opac pentru operații de tip
[test-and-set](https://en.wikipedia.org/wiki/Test-and-set)[^9].

Poate fi fie *setat* (set), fie *șters* (clear). Îl poți inițializa ca
șters cu:

```c
atomic_flag f = ATOMIC_FLAG_INIT;
```

Poți seta flag-ul atomic cu `atomic_flag_test_and_set()`, care va seta
flag-ul și va returna starea lui anterioară ca `_Bool` (true pentru
setat).

Poți șterge flag-ul atomic cu `atomic_flag_clear()`.

Iată un exemplu în care inițializăm flag-ul ca șters, îl setăm de două ori,
apoi îl ștergem din nou.

```c
#include <stdio.h>
#include <stdbool.h>   // Not needed in C23
#include <stdatomic.h>

atomic_flag f = ATOMIC_FLAG_INIT;

int main(void)
{
    bool r = atomic_flag_test_and_set(&f);
    printf("Value was: %d\n", r);           // 0

    r = atomic_flag_test_and_set(&f);
    printf("Value was: %d\n", r);           // 1

    atomic_flag_clear(&f);
    r = atomic_flag_test_and_set(&f);
    printf("Value was: %d\n", r);           // 0
}
```

## 40.11 `struct`-uri și `union`-uri atomice {#4011-atomic-structs-and-unions}

Folosind calificatorul sau specificatorul `_Atomic`, poți face
`struct`-uri sau `union`-uri atomice! Destul de uimitor.

Dacă nu sunt prea multe date acolo (adică doar câțiva bytes), tipul
atomic rezultat ar putea fi lock-free. Verifică asta cu
`atomic_is_lock_free()`.

```c numbers
#include <stdio.h>
#include <stdatomic.h>

int main(void)
{
    struct point {
        float x, y;
    };

    _Atomic(struct point) p;

    printf("Is lock free: %d\n", atomic_is_lock_free(&p));
}
```

Uite care e capcana: nu poți accesa câmpurile unui `struct` sau `union`
atomic… deci ce rost are? Ei bine, poți să *copiezi* atomic întregul `struct`
într-o variabilă non-atomică și apoi s-o folosești. Poți copia atomic și
în sens invers.

```c numbers
#include <stdio.h>
#include <stdatomic.h>

int main(void)
{
    struct point {
        float x, y;
    };

    _Atomic(struct point) p;
    struct point t;

    p = (struct point){1, 2};  // Atomic copy

    //printf("%f\n", p.x);  // Error

    t = p;   // Atomic copy

    printf("%f\n", t.x);  // OK!
}
```

Poți declara și un `struct` în care anumite câmpuri sunt atomice. E
definit de implementare dacă tipurile atomice sunt permise pe câmpurile de
biți.

## 40.12 Pointeri atomici {#4012-atomic-pointers}

Doar o notă aici despre unde se pune `_Atomic` când vine vorba de
pointeri.

În primul rând, pointeri către atomice (adică valoarea pointerului nu e
atomică, dar lucrul către care arată este):

```c
_Atomic int x;
_Atomic int *p;  // p is a pointer to an atomic int

p = &x;  // OK!
```

În al doilea rând, pointeri atomici către valori non-atomice (adică
valoarea pointerului în sine e atomică, dar lucrul către care arată nu
este):

```c
int x;
int * _Atomic p;  // p is an atomic pointer to an int

p = &x;  // OK!
```

În sfârșit, pointeri atomici către valori atomice (adică atât pointerul,
cât și lucrul către care arată sunt atomice):

```c
_Atomic int x;
_Atomic int * _Atomic p;  // p is an atomic pointer to an atomic int

p = &x;  // OK!
```

## 40.13 Ordinea memoriei {#4013-memory-order}

Am vorbit deja despre consistența secvențială, care e cea rezonabilă din
toată gașca. Dar mai există o mulțime de altele:

| `memory_order` | Descriere |
| --- | --- |
| `memory_order_seq_cst` | Consistență secvențială |
| `memory_order_acq_rel` | Acquire/Release |
| `memory_order_release` | Release |
| `memory_order_acquire` | Acquire |
| `memory_order_consume` | Consume |
| `memory_order_relaxed` | Relaxată |

Le poți specifica pe celelalte cu anumite funcții de bibliotecă. De
exemplu, poți aduna o valoare la o variabilă atomică așa:

```c
atomic_int x = 0;

x += 5;  // Sequential consistency, the default
```

Sau poți face același lucru cu funcția asta de bibliotecă:

```c
atomic_int x = 0;

atomic_fetch_add(&x, 5);  // Sequential consistency, the default
```

Sau poți face același lucru cu o ordonare explicită a memoriei:

```c
atomic_int x = 0;

atomic_fetch_add_explicit(&x, 5, memory_order_seq_cst);
```

Dar dacă n-am vrea consistență secvențială? Și ai vrea în schimb
acquire/release, dintr-un motiv sau altul? Pur și simplu numește-o:

```c
atomic_int x = 0;

atomic_fetch_add_explicit(&x, 5, memory_order_acq_rel);
```

Mai jos o să le luăm pe rând pe diferitele ordini ale memoriei. Nu te
juca cu nimic altceva în afară de consistența secvențială decât dacă știi
ce faci. E foarte ușor să faci greșeli care vor cauza eșecuri rare, greu
de reprodus.

### 40.13.1 Consistență secvențială {#40131-sequential-consistency}

- Operațiile de load fac acquire (vezi mai jos).
- Operațiile de store fac release (vezi mai jos).
- Operațiile de citire-modificare-scriere fac acquire, apoi release.

De asemenea, ca să se păstreze ordinea totală a acquire-urilor și
release-urilor, niciun acquire sau release nu va fi reordonat față de
celelalte. (Regulile de acquire/release nu interzic reordonarea unui
release urmat de un acquire. Dar regulile consistenței secvențiale o
interzic.)

### 40.13.2 Acquire {#40132-acquire}

Asta e ce se întâmplă la o operație de load/citire pe o variabilă atomică.

- Dacă un alt thread a făcut release pe variabila atomică asta, toate
  scrierile făcute de acel thread sunt acum vizibile în thread-ul ăsta.

- Accesele la memorie din thread-ul ăsta care se întâmplă după acest load
  nu pot fi reordonate înaintea lui.

### 40.13.3 Release {#40133-release}

Asta e ce se întâmplă la un store/o scriere a unei variabile atomice.

- Dacă un alt thread face mai târziu acquire pe variabila atomică asta,
  toate scrierile în memorie din thread-ul ăsta de dinainte de scrierea
  lui atomică devin vizibile pentru acel alt thread.

- Accesele la memorie din thread-ul ăsta care se întâmplă înainte de
  release nu pot fi reordonate după el.

### 40.13.4 Consume {#40134-consume}

Asta e una ciudată, asemănătoare cu o versiune mai puțin strictă de
acquire. Afectează accesele la memorie care sunt *dependente de date* de
variabila atomică.

A fi „dependent de date” înseamnă, vag, că variabila atomică e folosită
într-un calcul.

Adică, dacă un thread face consume pe o variabilă atomică, atunci toate
operațiile din thread-ul ăla care ajung să folosească variabila atomică
respectivă vor putea vedea scrierile în memorie din thread-ul care a făcut
release.

Compară cu acquire, unde scrierile în memorie din thread-ul care face
release vor fi vizibile pentru *toate* operațiile din thread-ul curent, nu
doar pentru cele dependente de date.

Tot ca la acquire, există o restricție privind operațiile care pot fi
reordonate *înainte* de consume. La acquire nu puteai reordona nimic
înaintea lui. La consume nu poți reordona înaintea lui nimic din ce
depinde de valoarea atomică încărcată.

### 40.13.5 Acquire/Release {#40135-acquirerelease}

Asta se aplică doar operațiilor de citire-modificare-scriere. E un acquire
și un release la pachet.

- La citire se face un acquire.
- La scriere se face un release.

### 40.13.6 Relaxată {#40136-relaxed}

Nicio regulă; e anarhie! Toată lumea poate reordona orice, oriunde!
Câini și pisici trăind împreună – isterie în masă!

De fapt, există o regulă. Citirile și scrierile atomice sunt tot
totul-sau-nimic. Dar operațiile pot fi reordonate după capriciu și nu
există absolut nicio sincronizare între thread-uri.

Există câteva cazuri de folosire pentru ordinea asta a memoriei, pe care
le poți găsi cu un pic de căutare, de exemplu contoarele simple.

Iar după o grămadă de scrieri relaxate poți folosi un fence ca să forțezi
sincronizarea.

## 40.14 Fence-uri {#4014-fences}

Știi cum release-urile și acquire-urile variabilelor atomice se produc pe
măsură ce le citești și le scrii?

Ei bine, se poate face un release sau un acquire și *fără* o variabilă
atomică.

Asta se numește *fence* (barieră). Deci, dacă vrei ca toate scrierile
dintr-un thread să fie vizibile în altă parte, poți ridica un fence de
release într-un thread și un fence de acquire în altul, exact cum
funcționează variabilele atomice.

Pentru că o operație de consume nu prea are sens pe un fence[^10], `memory_order_consume` e tratat ca acquire.

Poți ridica un fence cu orice ordine specificată:

```c
atomic_thread_fence(memory_order_release);
```

Există și o versiune ușoară de fence, de folosit cu handlerele de semnal,
numită `atomic_signal_fence()`.

Funcționează exact la fel ca `atomic_thread_fence()`, doar că:

- Se ocupă doar de vizibilitatea valorilor în interiorul aceluiași thread;
  nu există sincronizare cu alte thread-uri.

- Nu se emit instrucțiuni hardware de fence.

Dacă vrei să fii sigur că efectele secundare ale operațiilor non-atomice
(și ale operațiilor atomice relaxate) sunt vizibile în handlerul de semnal,
poți folosi fence-ul ăsta.

Ideea e că handlerul de semnal se execută în thread-ul *ăsta*, nu în
altul, așa că ăsta e un mod mai ușor de a te asigura că modificările din
afara handlerului de semnal sunt vizibile în interiorul lui (adică n-au
fost reordonate).

## 40.15 Referințe {#4015-references}

Dacă vrei să afli mai multe despre chestiile astea, iată câteva dintre
lucrurile care m-au ajutat să răzbat prin ele:

- Prezentarea lui Herb Sutter, *`atomic<>` Weapons*:

  - [Partea 1](https://www.youtube.com/watch?v=A8eCGOqgvH4)[^11]
  - [partea a 2-a](https://www.youtube.com/watch?v=KeLBd2EJLOU)[^12]

- [Materialele lui Jeff Preshing](https://preshing.com/archives/)[^13], mai ales:

  - [An Introduction to Lock-Free Programming](https://preshing.com/20120612/an-introduction-to-lock-free-programming/)[^14] (o introducere în programarea lock-free)
  - [Acquire and Release Semantics](https://preshing.com/20120913/acquire-and-release-semantics/)[^15] (semantica acquire și release)
  - [The *Happens-Before* Relation](https://preshing.com/20130702/the-happens-before-relation/)[^16] (relația *se-întâmplă-înainte*)
  - [The *Synchronizes-With* Relation](https://preshing.com/20130823/the-synchronizes-with-relation/)[^17] (relația *se-sincronizează-cu*)
  - [The Purpose of `memory_order_consume` in C++11](https://preshing.com/20140709/the-purpose-of-memory_order_consume-in-cpp11/)[^18] (rostul lui `memory_order_consume` în C++11)
  - [You Can Do Any Kind of Atomic Read-Modify-Write Operation](https://preshing.com/20150402/you-can-do-any-kind-of-atomic-read-modify-write-operation/)[^19] (poți face orice fel de operație atomică de citire-modificare-scriere)

- CPPReference:

  - [Ordinea memoriei](https://en.cppreference.com/w/c/atomic/memory_order)[^20]
  - [Tipuri atomice](https://en.cppreference.com/w/c/language/atomic)[^21]

- [Lockless Programming Considerations](https://docs.microsoft.com/en-us/windows/win32/dxtecharts/lockless-programming)[^22] de Bruce Dawson (considerații despre programarea fără lock-uri)

- Oamenii săritori și pricepuți de pe [r/C_Programming](https://www.reddit.com/r/C_Programming/)[^23]

[^1]: Macro-ul `__STDC_VERSION__` nu
    exista la începuturile C89, așa că, dacă îți faci griji pentru asta,
    verifică-l cu `#ifdef`.

[^2]: Motivul e că, la optimizare, compilatorul meu a
    pus valoarea lui `x` într-un registru, ca să facă bucla `while` rapidă.
    Dar registrul n-are de unde să știe că variabila a fost actualizată
    într-un alt thread, așa că nu vede niciodată `3490`. Asta nu ține de
    fapt de partea de *totul-sau-nimic* a atomicității, ci mai degrabă de
    aspectele de sincronizare din secțiunea următoare.

[^3]: Până nu spun altfel,
    vorbesc în general despre operații *consistente secvențial*. Mai multe
    despre ce înseamnă asta în curând.

[^4]: Cea mai sănătoasă la cap
    din perspectiva programatorului.

[^5]: Se pare că C++23 adaugă asta ca macro.

[^6]: Specificația notează că ar putea diferi ca
    dimensiune, reprezentare și aliniere.

[^7]: Am scos exemplul ăsta
    de nicăieri. Poate nu contează pe Intel/AMD, dar ar putea conta
    undeva, ce naiba!

[^8]: C++ precizează că, dacă semnalul e
    rezultatul unui apel la `raise()`, el e
    secvențiat *după* `raise()`.

[^9]: <https://en.wikipedia.org/wiki/Test-and-set>

[^10]: Pentru că
    consume se ocupă numai de operațiile care depind de valoarea variabilei
    atomice obținute prin acquire, iar la un fence nu există nicio
    variabilă atomică.

[^11]: <https://www.youtube.com/watch?v=A8eCGOqgvH4>

[^12]: <https://www.youtube.com/watch?v=KeLBd2EJLOU>

[^13]: <https://preshing.com/archives/>

[^14]: <https://preshing.com/20120612/an-introduction-to-lock-free-programming/>

[^15]: <https://preshing.com/20120913/acquire-and-release-semantics/>

[^16]: <https://preshing.com/20130702/the-happens-before-relation/>

[^17]: <https://preshing.com/20130823/the-synchronizes-with-relation/>

[^18]: <https://preshing.com/20140709/the-purpose-of-memory_order_consume-in-cpp11/>

[^19]: <https://preshing.com/20150402/you-can-do-any-kind-of-atomic-read-modify-write-operation/>

[^20]: <https://en.cppreference.com/w/c/atomic/memory_order>

[^21]: <https://en.cppreference.com/w/c/language/atomic>

[^22]: <https://docs.microsoft.com/en-us/windows/win32/dxtecharts/lockless-programming>

[^23]: <https://www.reddit.com/r/C_Programming/>
