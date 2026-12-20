# 4 Funcții {#4-functions}

> *„Domnule, nu într-un mediu ca acesta. De aceea am fost programat și
> pentru peste treizeci de funcții secundare care—”*
>
> —C3PO, înainte să fie întrerupt grosolan, raportând un număr de funcții
> suplimentare care azi nu mai impresionează pe nimeni, scenariul *Star Wars*

La fel ca alte limbaje cu care ești obișnuit, C are conceptul de
*funcții*.

Funcțiile pot primi o varietate de *argumente* și pot returna o valoare.
Un lucru important, totuși: tipurile argumentelor și al valorii returnate
sunt declarate dinainte – pentru că așa îi place lui C!

Hai să ne uităm la o funcție. Aceasta e o funcție care primește un `int`
ca argument și returnează un `int`.

```c numbers
#include <stdio.h>

int plus_one(int n)  // The "definition"
{
    return n + 1;
}
 
```

`int` de dinainte de `plus_one` indică tipul returnat.

`int n` indică faptul că această funcție primește un argument `int`,
stocat în *parametrul* `n`. Un parametru e un tip special de variabilă
locală în care sunt copiate argumentele.

O să insist aici pe faptul că argumentele sunt copiate în parametri. Multe
lucruri din C sunt mai ușor de înțeles dacă știi că parametrul e o *copie*
a argumentului, nu argumentul însuși. Mai multe despre asta într-un
minut.

Continuând programul în jos, în `main()`, putem vedea apelul funcției,
unde atribuim valoarea returnată variabilei locale `j`:

```c numbers=8
int main(void)
{
    int i = 10, j;
    
    j = plus_one(i);  // The "call"

    printf("i + 1 is %d\n", j);
}
```

> Înainte să uit, observă că am definit funcția înainte s-o folosesc. Dacă
> n-aș fi făcut asta, compilatorul nu ar fi știut încă de ea când compilează
> `main()` și ar fi dat o eroare de apel al unei funcții necunoscute. Există
> un mod mai corect de a scrie codul de mai sus, cu *prototipuri de
> funcții*, dar despre asta vom vorbi mai târziu.

Observă și că `main()` e o funcție!

Returnează un `int`.

Dar ce e chestia asta, `void`? E un cuvânt cheie folosit ca să indice că
funcția nu primește niciun argument.

Poți returna și `void`, ca să indici că nu returnezi nicio valoare:

```c numbers
#include <stdio.h>

// This function takes no arguments and returns no value:

void hello(void)
{
    printf("Hello, world!\n");
}

int main(void)
{
    hello();  // Prints "Hello, world!"
}
```

## 4.1 Transmiterea prin valoare {#41-passing-by-value}

Am menționat mai devreme că atunci când îi transmiți un argument unei
funcții, se face o copie a acelui argument și e stocată în parametrul
corespunzător.

Dacă argumentul e o variabilă, se face o copie a valorii acelei variabile
și e stocată în parametru.

Mai general, întreaga expresie a argumentului e evaluată și i se stabilește
valoarea. Acea valoare e copiată în parametru.

În orice caz, valoarea din parametru e un lucru de sine stătător. E
independentă de orice valori sau variabile ai folosit ca argumente când ai
apelat funcția.

Așa că hai să ne uităm la un exemplu. Studiază-l și vezi dacă poți
determina rezultatul înainte să-l rulezi:

```c numbers
#include <stdio.h>

void increment(int a)
{
    a++;
}

int main(void)
{
    int i = 10;

    increment(i);

    printf("i == %d\n", i);  // What does this print?
}
```

La prima vedere, pare că `i` e `10` și îl transmitem funcției
`increment()`. Acolo valoarea e incrementată, așa că atunci când o afișăm,
trebuie să fie `11`, nu?

> *„Obișnuiește-te cu dezamăgirea.”*
>
> —Temutul Pirat Roberts, *The Princess Bride*

Dar nu e `11` – afișează `10`! Cum așa?

Totul ține de faptul că expresiile pe care le transmiți funcțiilor sunt
*copiate* în parametrii lor corespunzători. Parametrul e o copie, nu
originalul.

Deci `i` e `10` acolo, în `main()`. Și îl transmitem lui `increment()`.
Parametrul corespunzător se numește `a` în acea funcție.

Și copierea are loc, ca printr-o atribuire. Aproximativ, `a = i`. Așa că
în acel moment `a` e `10`. Iar afară, în `main()`, și `i` e `10`.

Apoi îl incrementăm pe `a` la `11`. Dar nu ne atingem deloc de `i`!
Rămâne `10`.

În sfârșit, funcția se termină. Toate variabilele ei locale sunt aruncate
(pa, `a`!) și ne întoarcem în `main()`, unde `i` e tot `10`.

Și îl afișăm, obținem `10` și am terminat.

De aceea, în exemplul de mai devreme cu funcția `plus_one()`, am
returnat (`return`) valoarea modificată local, ca s-o putem vedea din nou
în `main()`.

Pare cam restrictiv, nu? Ca și cum ai putea primi înapoi de la o funcție o
singură bucată de date, asta e ce gândești. Există însă un alt mod de a
primi date înapoi; oamenii din lumea C îi spun *transmitere prin
referință*, iar asta e o poveste pe care o vom spune altă dată.

Dar niciun nume pompos nu te va face să uiți faptul că *TOT* ce îi
transmiți unei funcții e copiat *FĂRĂ EXCEPȚIE* în parametrul
corespunzător, iar funcția lucrează cu acea copie locală, *ORICE AR FI*.
Ține minte asta, chiar și când vorbim despre așa-zisa transmitere prin
referință.

## 4.2 Prototipuri de funcții {#42-function-prototypes}

Dacă îți amintești, pe vremea erei glaciare, acum câteva secțiuni, am
menționat că trebuie să definești funcția înainte s-o folosești, altfel
compilatorul nu ar ști de ea dinainte și ar crăpa cu o eroare.

Asta nu e chiar strict adevărat. Poți anunța compilatorul din timp că vei
folosi o funcție de un anumit tip, care are o anumită listă de parametri.
Așa, funcția poate fi definită oriunde (chiar și într-un alt fișier), cu
condiția ca *prototipul funcției* să fi fost declarat înainte să apelezi
acea funcție.

Din fericire, prototipul unei funcții e chiar foarte simplu. E doar o
copie a primei linii din definiția funcției, cu un punct și virgulă lipit
la final, ca să fie. De exemplu, codul ăsta apelează o funcție definită
mai târziu, pentru că întâi a fost declarat un prototip:

```c numbers
#include <stdio.h>

int foo(void);  // This is the prototype!

int main(void)
{
    int i;
    
    // We can call foo() here before its definition because the
    // prototype has already been declared, above!

    i = foo();
    
    printf("%d\n", i);  // 3490
}

int foo(void)  // This is the definition, just like the prototype!
{
    return 3490;
}
```

Dacă nu-ți declari funcția înainte s-o folosești (fie cu un prototip, fie
cu definiția ei), faci ceva numit *declarație implicită*. Asta era permis
în primul standard C (C89), iar acel standard are reguli despre ea, dar azi
nu mai e permisă. Și nu există niciun motiv legitim să te bazezi pe ea în
cod nou.

S-ar putea să observi ceva la codul de exemplu pe care l-am tot folosit…
Anume, am folosit buna și vechea funcție `printf()` fără s-o definim și
fără să-i declarăm un prototip! Cum scăpăm nepedepsiți cu fărădelegea
asta? De fapt, nu scăpăm. Există un prototip; e în fișierul header acela,
`stdio.h`, pe care l-am inclus cu `#include`, îți amintești? Deci suntem
tot în legalitate, domnule polițist!

## 4.3 Liste de parametri goale {#43-empty-parameter-lists}

În C23, o listă de parametri goală într-o definiție sau într-un prototip de
funcție înseamnă exact același lucru ca și cum ai fi scris `void` acolo.

```c
void foo();
void foo(void); // Same in C23
```

Acestea fiind spuse, codul C din zilele noastre pare să prefere încă
`void`-ul explicit în lista de parametri, mai ales pentru că, înainte de
C23, comportamentul unei liste de parametri goale e semnificativ diferit.
Și nu în sens bun.

Vom intra acum în detalii, dar pe scurt e așa: dacă există vreo șansă ca
acel cod să fie compilat vreodată cu un compilator de dinainte de C23,
folosește **întotdeauna** `void` ca să reprezinți o listă de parametri
goală în toate declarațiile de funcții.

Sunt două contexte pe care trebuie să le luăm în considerare.

- Omiterea tuturor parametrilor acolo unde e definită funcția
- Omiterea tuturor parametrilor într-un prototip

Hai să ne uităm întâi la o posibilă definiție de funcție:

```c
void foo()  // Should really have a `void` in there
{
    printf("Hello, world!\n");
}
```

Deși specificația spune că asta indică faptul că funcția `foo()` nu
primește parametri, compilatoarele sunt libere să nu te avertizeze dacă îi
transmiți din greșeală un argument. Și e comportament nedefinit dacă o
faci. Ca să eviți toate astea, pune pur și simplu `void` acolo.

În cazul unui prototip de funcție, există o diferență *semnificativă*
între a folosi `void` și a nu-l folosi:

```c
void foo();
void foo(void);  // Not the same!
```

Dacă lași `void` afară din prototip, îi spui compilatorului că nu există
informații suplimentare despre parametrii funcției. Practic, asta
dezactivează toată verificarea tipurilor, iar `void foo();` nu mai e de
fapt deloc un „prototip”. E doar o declarație anticipată.

Așa că, la un prototip, folosește **neapărat** `void` când ai o listă de
parametri goală.

Și, știi, e oricum o practică bună în toate cazurile. Poate într-o zi,
când toate compilatoarele de dinainte de C23 vor ieși din uz, vom putea
renunța la asta.
