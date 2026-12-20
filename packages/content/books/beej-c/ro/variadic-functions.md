# 25 Funcții variadice {#25-variadic-functions}

*Variadic* e un cuvânt pretențios pentru funcțiile care primesc un număr
oarecare de argumente.

O funcție obișnuită primește un număr fix de argumente, de exemplu:

```c
int add(int x, int y)
{
    return x + y;
}
```

Pe asta o poți apela doar cu exact două argumente, care corespund
parametrilor `x` și `y`.

```c
add(2, 3);
add(5, 12);
```

Dar dacă încerci cu mai multe, compilatorul nu te lasă:

```c
add(2, 3, 4);  // ERROR
add(5);        // ERROR
```

Funcțiile variadice ocolesc limitarea asta, până la un punct.

Am văzut deja un exemplu celebru: `printf()`! Îi poți da tot felul de
lucruri.

```c
printf("Hello, world!\n");
printf("The number is %d\n", 2);
printf("The number is %d and pi is %f\n", 2, 3.14159);
```

Pare că nu-i pasă câte argumente îi dai!

Ei bine, nu e chiar adevărat. Cu zero argumente primești o eroare:

```c
printf();  // ERROR
```

Asta ne duce la una dintre limitările funcțiilor variadice în C: trebuie să
aibă cel puțin un argument.

Dar în afară de asta, sunt destul de flexibile, permit chiar ca argumentele
să aibă tipuri diferite, exact cum face `printf()`.

Hai să vedem cum funcționează!

## 25.1 Puncte de suspensie în semnăturile funcțiilor {#251-ellipses-in-function-signatures}

Deci cum funcționează, din punct de vedere sintactic?

Ce faci e să pui la început toate argumentele care *trebuie* date (și ține
minte că trebuie să fie cel puțin unul), iar după ele pui `...`. Exact așa:

```c
void func(int a, ...)   // Literally 3 dots here
```

Iată niște cod care arată asta:

```c
#include <stdio.h>

void func(int a, ...)
{
    printf("a is %d\n", a);  // Prints "a is 2"
}

int main(void)
{
    func(2, 3, 4, 5, 6);
}
```

Deci, super, putem obține primul argument, care e în variabila `a`, dar ce
facem cu restul argumentelor? Cum ajungi la ele?

Aici începe distracția!

## 25.2 Cum obții argumentele în plus {#252-getting-the-extra-arguments}

Ca să meargă ceva din toate astea, va trebui să incluzi `<stdarg.h>`.

Mai întâi de toate, o să folosim o variabilă specială de tip `va_list`
(variable argument list, lista de argumente variabile) ca să ținem evidența
variabilei pe care o accesăm la un moment dat.

Ideea e că mai întâi începem să prelucrăm argumentele cu un apel la
`va_start()`, prelucrăm fiecare argument pe rând cu `va_arg()` și apoi, când
am terminat, încheiem cu `va_end()`.

Când apelezi `va_start()`, trebuie să-i dai *ultimul parametru cu nume*
(cel de dinaintea lui `...`), ca să știe de unde să înceapă să caute
argumentele în plus.

Iar când apelezi `va_arg()` ca să obții următorul argument, trebuie să-i spui
tipul argumentului pe care să-l ia.

Iată un exemplu care adună un număr oarecare de întregi. Primul argument e
numărul de întregi de adunat. O să ne folosim de el ca să aflăm de câte ori
trebuie să apelăm `va_arg()`.

```c numbers
#include <stdio.h>
#include <stdarg.h>

int add(int count, ...)
{
    int total = 0;
    va_list va;

    va_start(va, count);   // Start with arguments after "count"

    for (int i = 0; i < count; i++) {
        int n = va_arg(va, int);   // Get the next int

        total += n;
    }

    va_end(va);  // All done

    return total;
}

int main(void)
{
    printf("%d\n", add(4, 6, 2, -4, 17));  // 6 + 2 - 4 + 17 = 21
    printf("%d\n", add(2, 22, 44));        // 22 + 44 = 66
}
```

(Reține că, atunci când e apelată `printf()`, folosește numărul de `%d`-uri
(sau ce-or fi) din string-ul de format ca să știe câte argumente mai sunt!)

Dacă sintaxa lui `va_arg()` ți se pare ciudată (din cauza numelui de tip care
plutește liber pe acolo), nu ești singurul. Astea sunt implementate cu
macro-uri de preprocesor, ca să încapă acolo toată magia necesară.

## 25.3 Ce face `va_list` {#253-va_list-functionality}

Ce e variabila aia `va_list` pe care o folosim acolo sus? E o variabilă
opacă[^1] care ține informația despre argumentul pe care îl vom lua data
viitoare cu `va_arg()`. Vezi cum apelăm `va_arg()` iar și iar? Variabila
`va_list` e un semn de carte care ține evidența progresului de până acum.

Dar trebuie să inițializăm variabila aia cu o valoare cu sens. Aici intră în
scenă `va_start()`.

Când am apelat `va_start(va, count)`, mai sus, spuneam: „Inițializează
variabila `va` ca să arate către argumentul variabil aflat *imediat după*
`count`.”

Și de *asta* trebuie să avem cel puțin o variabilă cu nume în lista de
argumente[^2].

Odată ce ai pointerul ăla către parametrul inițial, poți obține ușor valorile
argumentelor următoare apelând `va_arg()` în mod repetat. Când faci asta,
trebuie să-i dai variabila ta `va_list` (ca să poată ține în continuare
evidența locului în care ești), precum și tipul argumentului pe care urmează
să-l copiezi.

E treaba ta, ca programator, să-ți dai seama ce tip îi vei da lui `va_arg()`.
În exemplul de mai sus am folosit doar `int`-uri. Dar în cazul lui `printf()`,
ea folosește specificatorul de format ca să hotărască ce tip să ia mai
departe.

Iar când ai terminat, apelează `va_end()` ca să încheii. **Trebuie**
(spune specificația) să-l apelezi pe o anumită variabilă `va_list` înainte să
decizi să apelezi din nou fie `va_start()`, fie `va_copy()` pe ea. Știu că nu
am vorbit încă despre `va_copy()`.

Deci succesiunea standard e:

- `va_start()` ca să-ți inițializezi variabila `va_list`
- `va_arg()`, în mod repetat, ca să obții valorile
- `va_end()` ca să-ți dezinițializezi variabila `va_list`

Am menționat mai sus și `va_copy()`; face o copie a variabilei tale `va_list`
exact în aceeași stare. Adică, dacă nu ai început cu `va_arg()` pe variabila
sursă, nici cea nouă nu va fi începută. Dacă ai consumat până acum 5 variabile
cu `va_arg()`, copia va reflecta și ea asta.

`va_copy()` poate fi utilă dacă trebuie să parcurgi argumentele înainte, dar
trebuie totodată să ții minte locul în care ești acum.

## 25.4 Funcții din bibliotecă care folosesc `va_list`-uri {#254-library-functions-that-use-va_lists}

Una dintre celelalte utilizări ale lor e chiar mișto: să-ți scrii propria
variantă de `printf()`. Ar fi o pacoste să trebuiască să tratezi toți
specificatorii ăia de format, nu? Toate miliardele de ei?

Din fericire, există variante de `printf()` care primesc ca argument un
`va_list` în lucru. Le poți folosi ca să le împachetezi și să-ți faci
propriile `printf()`-uri!

Funcțiile astea încep cu litera `v`, de exemplu `vprintf()`, `vfprintf()`,
`vsprintf()` și `vsnprintf()`. Practic toate vechile tale clasice `printf()`,
doar cu un `v` în față.

Hai să facem o funcție `my_printf()` care merge exact ca `printf()`, doar că
primește un argument în plus la început.

```c numbers
#include <stdio.h>
#include <stdarg.h>

int my_printf(int serial, const char *format, ...)
{
    va_list va;
    int rv;

    // Do my custom work
    printf("The serial number is: %d\n", serial);

    // Then pass the rest off to vprintf()
    va_start(va, format);
    rv = vprintf(format, va);
    va_end(va);

    return rv;
}

int main(void)
{
    int x = 10;
    float y = 3.2;

    my_printf(3490, "x is %d, y is %f\n", x, y);
}
```

Vezi ce am făcut acolo? Pe liniile 12-14 am pornit o nouă variabilă `va_list`
și apoi i-am dat-o direct lui `vprintf()`. Iar ea știe exact ce să facă cu
ea, pentru că are încorporată toată deșteptăciunea lui `printf()`.

Totuși, tot trebuie să apelăm `va_end()` când am terminat, așa că nu uita de
asta!

## 25.5 Capcane cu macro-urile variadice {#255-variadic-macro-gotchas}

Cum am menționat, `va_start()` și `va_end()` ar putea fi macro-uri. Una
dintre consecințele acestui lucru ar putea fi că pot, eventual, introduce un nou domeniu de
vizibilitate local. (Adică dacă `va_start()` are `{`, iar `va_end()` conține
`}`.)

Așa că trebuie să fim atenți la posibile probleme cu domeniul de vizibilitate.
Ia exemplul următor:

```c
va_start(va, format);          // may contain {
int rv = vprintf(format, va);
va_end(va);                    // may contain }

return rv;
```

Dacă `va_start()` deschide un nou domeniu de vizibilitate, `rv` va fi local
acelui domeniu, iar apoi instrucțiunea `return` va eșua. Dar, pe furiș, asta
se va întâmpla doar pe compilatoarele care se întâmplă să facă așa ceva cu
macro-urile `va`.

[^1]: Adică noi, umilii dezvoltatori, nu ar trebui să știm ce e acolo sau ce
    înseamnă. Specificația nu impune în detaliu ce e.

[^2]: Sincer, ar fi posibil să eliminăm limitarea asta
    din limbaj, dar ideea e că macro-urile `va_start()`, `va_arg()` și
    `va_end()` ar trebui să poată fi scrise în C. Iar ca să se întâmple
    asta, avem nevoie de un mod de a inițializa un pointer către locul
    primului parametru. Iar pentru asta avem nevoie de *numele* primului
    parametru. Ar fi nevoie de o extensie a limbajului ca asta să fie
    posibilă și, până acum, comitetul nu a găsit un motiv s-o facă.
