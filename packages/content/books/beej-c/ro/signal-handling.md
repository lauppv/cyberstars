# 29 Tratarea semnalelor {#29-signal-handling}

Înainte să începem, o să te sfătuiesc să ignori în general tot capitolul ăsta
și să folosești funcțiile de tratare a semnalelor ale sistemului tău de
operare, (foarte probabil) superioare. Sistemele de tip Unix au familia de
funcții `sigaction()`, iar Windows are… ce-o avea[^1].

Acum că am lămurit asta, ce sunt semnalele?

## 29.1 Ce sunt semnalele? {#291-what-are-signals}

Un *semnal* e *ridicat* (raised) la o varietate de evenimente externe.
Programul tău poate fi configurat să fie întrerupt ca să *trateze* semnalul
și, opțional, să continue de unde a rămas după ce semnalul a fost tratat.

Gândește-te la el ca la o funcție care e apelată automat când apare unul
dintre evenimentele astea externe.

Care sunt evenimentele astea? Pe sistemul tău sunt probabil o mulțime, dar în
specificația C sunt doar câteva:

| Semnal | Descriere |
| --- | --- |
| `SIGABRT` | Terminare anormală – ce se întâmplă când e apelată `abort()`. |
| `SIGFPE` | Excepție de virgulă mobilă. |
| `SIGILL` | Instrucțiune ilegală. |
| `SIGINT` | Întrerupere – de obicei rezultatul apăsării `CTRL-C`. |
| `SIGSEGV` | „Segmentation Violation” (încălcarea segmentării): acces invalid la memorie. |
| `SIGTERM` | S-a cerut terminarea. |

Îți poți configura programul să ignore, să trateze sau să lase acțiunea
implicită pentru fiecare dintre ele, folosind funcția `signal()`.

## 29.2 Cum tratezi semnalele cu `signal()` {#292-handling-signals-with-signal}

Apelul `signal()` primește doi parametri: semnalul în cauză și o acțiune de
făcut când semnalul e ridicat.

Acțiunea poate fi unul din trei lucruri:

- Un pointer către o funcție handler.
- `SIG_IGN`, ca să ignore semnalul.
- `SIG_DFL`, ca să refacă handler-ul implicit pentru semnal.

Hai să scriem un program din care nu poți ieși cu `CTRL-C`. (Nu te agita – în
programul următor poți apăsa și `RETURN` și va ieși.)

```c numbers
#include <stdio.h>
#include <signal.h>

int main(void)
{
    char s[1024];

    signal(SIGINT, SIG_IGN);    // Ignore SIGINT, caused by ^C

    printf("Try hitting ^C... (hit RETURN to exit)\n");

    // Wait for a line of input so the program doesn't just exit
    fgets(s, sizeof s, stdin);
}
```

Uită-te la linia 8 – îi spunem programului să ignore `SIGINT`, semnalul de
întrerupere care e ridicat când se apasă `CTRL-C`. Oricât l-ai apăsa, semnalul
rămâne ignorat. Dacă pui linia 8 în comentariu, vei vedea că poți da `CTRL-C`
nestingherit și să închizi programul pe loc.

## 29.3 Cum scrii handler-e de semnal {#293-writing-signal-handlers}

Am menționat că poți scrie și o funcție handler care e apelată când e ridicat
semnalul.

Astea sunt destul de simple, dar sunt și foarte limitate ca posibilități în
ce privește specificația.

Înainte să începem, hai să ne uităm la prototipul funcției pentru apelul
`signal()`:

```c
void (*signal(int sig, void (*func)(int)))(int);
```

Destul de ușor de citit, nu?

*GREȘIT!* `:)`

Hai să ne luăm un moment să-l desfacem în bucăți, ca exercițiu.

`signal()` primește două argumente: un întreg `sig`, care reprezintă semnalul,
și un pointer `func` către handler (handler-ul returnează `void` și primește
un `int` ca argument), evidențiate mai jos:

```c
                sig          func
              |-----|  |---------------|
void (*signal(int sig, void (*func)(int)))(int);
```

Practic, îi vom da numărul semnalului pe care ne interesează să-l prindem și îi
vom da un pointer către o funcție de forma:

```c
void f(int x);
```

care va face prinderea propriu-zisă.

Acum – ce facem cu restul prototipului ăluia? Practic e în întregime tipul
returnat. Vezi tu, `signal()` va returna, la succes, orice i-ai dat ca
`func`… deci asta înseamnă că returnează un pointer către o funcție care
returnează `void` și primește un `int` ca argument.

```c
returned
function    indicates we're              and
returns     returning a                  that function
void        pointer to function          takes an int
|--|        |                                   |---|
void       (*signal(int sig, void (*func)(int)))(int);
```

În plus, poate returna `SIG_ERR` în caz de eroare.

Hai să facem un exemplu în care trebuie să apeși `CTRL-C` de două ori ca să
ieși.

Vreau să fie clar că programul ăsta are comportament nedefinit în câteva
feluri. Dar probabil o să-ți meargă, iar e greu să vii cu exemple netriviale
portabile.

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <signal.h>

int count = 0;

void sigint_handler(int signum)
{
    // The compiler is allowed to run:
    //
    //   signal(signum, SIG_DFL)
    //
    // when the handler is called. So we reset the handler here:
    signal(SIGINT, sigint_handler);

    (void)signum;   // Get rid of unused variable warning

    count++;                       // Undefined behavior
    printf("Count: %d\n", count);  // Undefined behavior

    if (count == 2) {
        printf("Exiting!\n");      // Undefined behavior
        exit(0);
    }
}

int main(void)
{
    signal(SIGINT, sigint_handler);

    printf("Try hitting ^C...\n");

    for(;;);  // Wait here forever
}
```

Unul dintre lucrurile pe care le vei observa e că pe linia 14 resetăm
handler-ul de semnal. Asta pentru că C are opțiunea de a reseta handler-ul de
semnal la comportamentul lui `SIG_DFL` înainte să ruleze handler-ul tău. Cu
alte cuvinte, ar putea fi valabil o singură dată. Așa că îl resetăm primul
lucru, ca să-l tratăm din nou și data viitoare.

În cazul ăsta ignorăm valoarea returnată de `signal()`. Dacă l-am fi setat
mai devreme la un alt handler, ar returna un pointer către handler-ul ăla, pe
care l-am putea obține așa:

```c
// old_handler is type "pointer to function that takes a single
// int parameter and returns void":

void (*old_handler)(int);

old_handler = signal(SIGINT, sigint_handler);
```

Acestea fiind spuse, nu știu sigur un caz de utilizare comun pentru asta. Dar
dacă ai nevoie de handler-ul vechi dintr-un motiv oarecare, îl poți obține
așa.

O notă rapidă despre linia 16 – e doar ca să-i spunem compilatorului să nu ne
avertizeze că nu folosim variabila asta. E ca și cum ai spune: „Știu că n-o
folosesc; nu trebuie să mă avertizezi.”

Și, în sfârșit, vei vedea că am marcat comportamentul nedefinit în câteva
locuri. Mai multe despre asta în secțiunea următoare.

## 29.4 Ce putem face de fapt? {#294-what-can-we-actually-do}

Se pare că suntem destul de limitați în ce putem și ce nu putem face în
handler-ele noastre de semnal. Ăsta e unul dintre motivele pentru care spun că
nici n-ar trebui să te obosești cu asta, ci să folosești în schimb tratarea
semnalelor oferită de sistemul tău de operare (de ex. `sigaction()` pentru
sistemele de tip Unix).

Wikipedia merge până acolo încât spune că singurul lucru cu adevărat portabil
pe care îl poți face e să apelezi `signal()` cu `SIG_IGN` sau `SIG_DFL` și
atât.

Iată ce **nu** putem face în mod portabil:

- Să apelăm orice funcție din biblioteca standard.
  - Cum ar fi `printf()`, de exemplu.
  - Cred că probabil e sigur să apelezi funcții restartabile/reentrante,
    dar specificația nu-ți dă libertatea asta.
- Să citim sau să setăm valori dintr-o variabilă locală `static`, cu domeniu
  de vizibilitate de fișier sau locală thread-ului (thread-local).
  - Doar dacă e un obiect atomic lock-free sau…
  - Atribui unei variabile de tip `volatile sig_atomic_t`.

Ultima parte – `sig_atomic_t` – e biletul tău ca să scoți date dintr-un
handler de semnal. (Doar dacă nu vrei să folosești obiecte atomice lock-free,
ceea ce e în afara subiectului acestei secțiuni[^2].) E un tip întreg care
poate fi sau nu cu semn. Și e limitat la ce poți pune în el.

Poți vedea valorile minime și maxime permise în macro-urile `SIG_ATOMIC_MIN`
și `SIG_ATOMIC_MAX`[^3].

Ca să fie totul și mai confuz, specificația mai spune că nu te poți referi
„la niciun obiect cu durată de stocare statică sau de thread care nu e un
obiect atomic lock-free, altfel decât atribuind o valoare unui obiect
declarat ca `volatile sig_atomic_t` \[…\]”

Cum citesc eu asta, nu poți citi sau scrie nimic care nu e un obiect atomic
lock-free. Și poți atribui unui obiect care e `volatile sig_atomic_t`.

Dar poți citi din el? Sincer, nu văd de ce nu, doar că specificația insistă
foarte apăsat să menționeze atribuirea. Dar dacă trebuie să-l citești și să
iei vreun fel de decizie pe baza lui, s-ar putea să deschizi loc pentru
niște race conditions (condiții de cursă).

Având asta în minte, putem rescrie codul nostru „apasă `CTRL-C` de două ori ca
să ieși” ca să fie un pic mai portabil, deși cu mai puține vorbe la ieșire.

Hai să schimbăm handler-ul nostru de `SIGINT` ca să nu facă nimic altceva decât
să incrementeze o valoare de tip `volatile sig_atomic_t`. Așa va număra de
câte ori a fost apăsat `CTRL-C`.

Apoi, în bucla principală, vom verifica dacă acel contor a trecut de `2` și
vom ieși dacă da.

```c numbers
#include <stdio.h>
#include <signal.h>

volatile sig_atomic_t count = 0;

void sigint_handler(int signum)
{
    (void)signum;                    // Unused variable warning

    signal(SIGINT, sigint_handler);  // Reset signal handler

    count++;                         // Undefined behavior
}

int main(void)
{
    signal(SIGINT, sigint_handler);

    printf("Hit ^C twice to exit.\n");

    while(count < 2);
}
```

Iar comportament nedefinit? Cum citesc eu, da, pentru că trebuie să citim
valoarea ca s-o incrementăm și s-o păstrăm. Un alt thread s-ar putea băga
peste `count` și ne-ar enerva. Dar în cazul ăsta simplu nu e niciun alt
thread care să facă asta, așa că putem trece cu vederea abaterea și să ne
bucurăm fericiți de demonstrație.

Dacă vrem doar să amânăm ieșirea cu o apăsare de `CTRL-C`, putem face asta
fără prea mare bătaie de cap. Dar orice amânare în plus ar cere o înlănțuire
ridicolă de funcții.

Ce vom face e să-l tratăm o dată, iar handler-ul va reseta semnalul la
comportamentul lui implicit (adică să iasă):

```c numbers
#include <stdio.h>
#include <signal.h>

void sigint_handler(int signum)
{
    (void)signum;                      // Unused variable warning
    signal(SIGINT, SIG_DFL);           // Reset signal handler
}

int main(void)
{
    signal(SIGINT, sigint_handler);

    printf("Hit ^C twice to exit.\n");

    while(1);
}
```

Mai târziu, când ne vom uita la variabilele atomice lock-free, vom vedea un
mod de a repara versiunea cu `count` (presupunând că variabilele atomice
lock-free sunt disponibile pe sistemul tău).

De asta, la început, îți sugeram să te uiți la sistemul de semnale încorporat
în sistemul tău de operare, ca alternativă probabil superioară.

## 29.5 Prietenii nu-și lasă prietenii să folosească `signal()` {#295-friends-dont-let-friends-signal}

Încă o dată, folosește tratarea semnalelor încorporată în sistemul tău de
operare sau ceva echivalent. Nu e în specificație, nu e la fel de portabilă,
dar probabil e mult mai capabilă. În plus, sistemul tău de operare are
probabil definite o serie de semnale care nu sunt în specificația C. Și oricum
e greu să scrii cod portabil folosind `signal()`.

[^1]: Se pare că, în adâncul lui,
    nu face deloc semnale în stil Unix, iar ele sunt simulate pentru
    aplicațiile de consolă.

[^2]: Ca să fie totul și mai confuz, `sig_atomic_t`
    e mai vechi decât atomicele lock-free și nu e același lucru.

[^3]: Dacă `sig_action_t` e cu semn,
    intervalul va fi cel puțin de la `-127` la `127`. Dacă e fără semn, cel
    puțin de la `0` la `255`.
