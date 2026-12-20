# 28 Ieșirea dintr-un program {#28-exiting-a-program}

Se pare că există o mulțime de moduri de a face asta, și chiar moduri de a
pune „cârlige” (hooks), ca o funcție să ruleze când un program se încheie.

În capitolul ăsta o să ne scufundăm și o să le vedem pe toate.

Am vorbit deja despre ce înseamnă codul de stare la ieșire (exit status) în
secțiunea [Starea la
ieșire](the-outside-environment.md#182-exit-status), așa că întoarce-te acolo
și recitește dacă e nevoie.

Toate funcțiile din secțiunea asta sunt în `<stdlib.h>`.

## 28.1 Ieșiri normale {#281-normal-exits}

O să începem cu modurile obișnuite de a ieși dintr-un program și apoi o să
sărim la câteva dintre cele mai rare și mai ezoterice.

Când ieși normal dintr-un program, toate stream-urile de I/O deschise sunt
golite (flushed) și fișierele temporare sunt șterse. Practic e o ieșire
frumoasă, în care totul e curățat și tratat. E ce vrei să faci aproape tot
timpul, dacă nu ai motive să faci altfel.

### 28.1.1 Cum returnezi din `main()` {#2811-returning-from-main}

Dacă ai observat, `main()` are tipul returnat `int`… și totuși rareori, dacă
vreodată, am dat `return` cu ceva din `main()`.

Asta pentru că doar `main()` (și nu pot sublinia destul că acest caz special
se aplică *doar* lui `main()` și niciunei alte funcții, nicăieri) are un
`return 0` *implicit* dacă ajungi la capătul ei.

Poți da explicit `return` din `main()` oricând vrei, iar unii programatori
simt că e mai *Corect* să ai mereu un `return` la sfârșitul lui `main()`. Dar
dacă îl lași deoparte, C ți-l pune acolo.

Deci… iată regulile pentru `return` în `main()`:

- Poți returna o stare de ieșire din `main()` cu o instrucțiune `return`.
  `main()` e singura funcție cu acest comportament special. Dacă folosești
  `return` în orice altă funcție, doar te întorci din funcția aia la cel
  care a apelat-o.
- Dacă nu dai explicit `return` și pur și simplu ajungi la capătul lui
  `main()`, e exact ca și cum ai fi returnat `0` sau `EXIT_SUCCESS`.

### 28.1.2 `exit()` {#2812-exit}

Și asta și-a făcut apariția de câteva ori. Dacă apelezi `exit()` de oriunde
din programul tău, programul se va încheia în punctul ăla.

Argumentul pe care i-l dai lui `exit()` e starea de ieșire.

### 28.1.3 Cum pui handler-e de ieșire cu `atexit()` {#2813-setting-up-exit-handlers-with-atexit}

Poți înregistra funcții care să fie apelate când un program se încheie, fie
prin returnare din `main()`, fie prin apelarea funcției `exit()`.

Un apel la `atexit()` cu numele funcției handler rezolvă treaba. Poți
înregistra mai multe handler-e de ieșire, iar ele vor fi apelate în ordinea
inversă înregistrării.

Iată un exemplu:

```c numbers
#include <stdio.h>
#include <stdlib.h>

void on_exit_1(void)
{
    printf("Exit handler 1 called!\n");
}

void on_exit_2(void)
{
    printf("Exit handler 2 called!\n");
}

int main(void)
{
    atexit(on_exit_1);
    atexit(on_exit_2);
    
    printf("About to exit...\n");
}
```

Iar ieșirea e:

```text
About to exit...
Exit handler 2 called!
Exit handler 1 called!
```

## 28.2 Ieșiri mai rapide cu `quick_exit()` {#282-quicker-exits-with-quick_exit}

E asemănătoare cu o ieșire normală, doar că:

- Fișierele deschise s-ar putea să nu fie golite.
- Fișierele temporare s-ar putea să nu fie șterse.
- Handler-ele `atexit()` nu vor fi apelate.

Dar există un mod de a înregistra handler-e de ieșire: apelezi
`at_quick_exit()` la fel cum ai apela `atexit()`.

```c numbers
#include <stdio.h>
#include <stdlib.h>

void on_quick_exit_1(void)
{
    printf("Quick exit handler 1 called!\n");
}

void on_quick_exit_2(void)
{
    printf("Quick exit handler 2 called!\n");
}

void on_exit(void)
{
    printf("Normal exit--I won't be called!\n");
}

int main(void)
{
    at_quick_exit(on_quick_exit_1);
    at_quick_exit(on_quick_exit_2);

    atexit(on_exit);  // This won't be called

    printf("About to quick exit...\n");

    quick_exit(0);
}
```

Ceea ce dă ieșirea asta:

```text
About to quick exit...
Quick exit handler 2 called!
Quick exit handler 1 called!
```

Merge exact ca `exit()`/`atexit()`, doar că golirea fișierelor și curățenia
s-ar putea să nu fie făcute.

## 28.3 Distruge-l de pe orbită: `_Exit()` {#283-nuke-it-from-orbit-_exit}

Apelul lui `_Exit()` iese imediat, punct. Nu se execută nicio funcție callback
de la ieșire. Fișierele nu vor fi golite. Fișierele temporare nu vor fi șterse.

Folosește-o dacă trebuie să ieși *chiar acum, fir-ar al naibii* (right
fargin’ now).

## 28.4 Ieșire uneori: `assert()` {#284-exiting-sometimes-assert}

Instrucțiunea `assert()` e folosită ca să insiști că ceva e adevărat, altfel
programul se va încheia.

Programatorii folosesc des un assert ca să prindă erori de tipul
Nu-Ar-Trebui-Să-Se-Întâmple-Niciodată.

```c
#define PI 3.14159

assert(PI > 3);   // Sure enough, it is, so carry on
```

față de:

```c
goats -= 100;

assert(goats >= 0);  // Can't have negative goats
```

În cazul ăsta, dacă încerc să-l rulez și `goats` scade sub `0`, se întâmplă
asta:

```text
goat_counter: goat_counter.c:8: main: Assertion `goats >= 0' failed.
Aborted
```

și sunt aruncat înapoi în linia de comandă.

Asta nu e prea prietenos cu utilizatorul, așa că e folosit doar pentru lucruri
pe care utilizatorul nu le va vedea niciodată. Și deseori oamenii [își scriu
propriile macro-uri assert, care pot fi dezactivate mai
ușor](the-c-preprocessor.md#197-example-an-assert-macro).

## 28.5 Ieșire anormală: `abort()` {#285-abnormal-exit-abort}

O poți folosi dacă ceva a mers îngrozitor de prost și vrei să-i dai de știre
mediului exterior. Nici asta nu va curăța neapărat fișierele deschise etc.

Rareori am văzut-o folosită.

Un pic de anticipare despre *semnale*: de fapt asta funcționează ridicând un
`SIGABRT`, care va încheia procesul.

Ce se întâmplă după aceea depinde de sistem, dar pe sistemele de tip Unix era
obișnuit ca programul să [facă dump de core](https://en.wikipedia.org/wiki/Core_dump)[^1]
în timp ce se termina.

[^1]: <https://en.wikipedia.org/wiki/Core_dump>
