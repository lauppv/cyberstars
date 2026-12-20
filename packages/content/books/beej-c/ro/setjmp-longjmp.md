# 34 Salturi lungi cu `setjmp`, `longjmp` {#34-long-jumps-with-setjmp-longjmp}

Am văzut deja `goto`, care sare în domeniul de vizibilitate al funcției. Dar
`longjmp()` îți permite să sari înapoi într-un punct anterior al execuției,
înapoi într-o funcție care a apelat-o pe cea curentă.

Există multe limitări și capcane, dar poate fi o funcție utilă când vrei să
fugi din adâncul stivei de apeluri înapoi la o stare anterioară.

Din experiența mea, e o funcționalitate folosită foarte rar.

## 34.1 Cum folosești `setjmp` și `longjmp` {#341-using-setjmp-and-longjmp}

Dansul pe care îl facem aici e, practic, să punem un semn de carte în
execuție cu `setjmp()`. Mai târziu, vom apela `longjmp()`, iar ea va sări
înapoi în punctul anterior al execuției unde am pus semnul de carte cu
`setjmp()`.

Și poate face asta chiar dacă între timp ai apelat subfuncții.

Iată o demonstrație rapidă în care intrăm în funcții câteva niveluri mai
adânc și apoi fugim de acolo.

Vom folosi o variabilă cu domeniu de vizibilitate de fișier, `env`, ca să
păstrăm *starea* lucrurilor când apelăm `setjmp()`, ca s-o putem reface când
apelăm `longjmp()` mai târziu. E variabila în care ne amintim „locul”.

Variabila `env` e de tipul `jmp_buf`, un tip opac declarat în `<setjmp.h>`.

```c numbers
#include <stdio.h>
#include <setjmp.h>

jmp_buf env;

void depth2(void)
{
    printf("Entering depth 2\n");
    longjmp(env, 3490);           // Bail out
    printf("Leaving depth 2\n");  // This won't happen
}

void depth1(void)
{
    printf("Entering depth 1\n");
    depth2();
    printf("Leaving depth 1\n");  // This won't happen
}

int main(void)
{
    switch (setjmp(env)) {
      case 0:
          printf("Calling into functions, setjmp() returned 0\n");
          depth1();
          printf("Returned from functions\n");  // This won't happen
          break;

      case 3490:
          printf("Bailed back to main, setjmp() returned 3490\n");
          break;
    }
}
```

Când îl rulezi, afișează:

```text
Calling into functions, setjmp() returned 0
Entering depth 1
Entering depth 2
Bailed back to main, setjmp() returned 3490
```

Dacă încerci să pui ieșirea asta lângă cod, e clar că se petrec niște
chestii chiar *ciudate*.

Unul dintre cele mai izbitoare lucruri e că `setjmp()` returnează *de două
ori*. Ce naiba (what the actual frank)? Ce vrăjitorie e asta?!

Deci uite care e treaba: dacă `setjmp()` returnează `0`, înseamnă că ai pus
cu succes „semnul de carte” în punctul acela.

Dacă returnează altceva decât zero, înseamnă că tocmai te-ai întors la
„semnul de carte” pus mai devreme. (Iar valoarea returnată e cea pe care i-o
dai lui `longjmp()`.)

Așa poți face diferența între a pune semnul de carte și a te întoarce la el
mai târziu.

Deci când codul de mai sus apelează `setjmp()` prima dată, `setjmp()`
*salvează* starea în variabila `env` și returnează `0`. Mai târziu, când
apelăm `longjmp()` cu același `env`, ea reface starea, iar `setjmp()`
returnează valoarea care i-a fost dată lui `longjmp()`.

## 34.2 Capcane {#342-pitfalls}

Pe dedesubt, treaba e destul de simplă. De obicei, *stack pointer*-ul (pointerul
de stivă) ține evidența locurilor din memorie unde sunt stocate variabilele
locale, iar *program counter*-ul (contorul de program) ține evidența adresei
instrucțiunii care se execută în acel moment[^1].

Deci, dacă vrem să sărim înapoi la o funcție anterioară, e practic doar o
chestiune de a reface stack pointer-ul și program counter-ul la valorile
păstrate în variabila `jmp_buf` și de a ne asigura că valoarea returnată e
setată corect. Iar apoi execuția va continua de acolo.

Dar o mulțime de factori complică treaba asta și creează un număr
considerabil de capcane cu comportament nedefinit.

### 34.2.1 Valorile variabilelor locale {#3421-the-values-of-local-variables}

Dacă vrei ca valorile variabilelor locale automatice (non-`static` și
non-`extern`) să rămână în funcția care a apelat `setjmp()` după ce are loc
un `longjmp()`, trebuie să declari variabilele acelea `volatile`.

Tehnic, trebuie să fie `volatile` doar dacă se schimbă între momentul în
care e apelată `setjmp()` și cel în care e apelată `longjmp()`[^2].

De exemplu, dacă rulăm codul ăsta:

```c
int x = 20;

if (setjmp(env) == 0) {
    x = 30;
}
```

și apoi mai târziu ne întoarcem cu `longjmp()`, valoarea lui `x` va fi
nedeterminată.

Dacă vrem să reparăm asta, `x` trebuie să fie `volatile`:

```c
volatile int x = 20;

if (setjmp(env) == 0) {
    x = 30;
}
```

Acum valoarea va fi cea corectă, `30`, după ce un `longjmp()` ne întoarce în
punctul ăsta.

### 34.2.2 Câtă stare se salvează? {#3422-how-much-state-is-saved}

Când faci `longjmp()`, execuția continuă din punctul `setjmp()`-ului
corespunzător. Și atât.

Specificația subliniază că e exact ca și cum ai fi sărit înapoi în funcție în
punctul acela, cu variabilele locale setate la ce valori aveau când a fost
făcut apelul `longjmp()`.

Lucrurile care nu sunt refăcute includ, parafrazând specificația:

- Flag-urile de stare pentru virgulă mobilă
- Fișierele deschise
- Orice altă componentă a mașinii abstracte

### 34.2.3 Nu poți numi nimic `setjmp` {#3423-you-cant-name-anything-setjmp}

Nu poți avea niciun identificator `extern` cu numele `setjmp`. Sau, dacă
`setjmp` e un macro, nu poți să-l anulezi cu undef.

Ambele sunt comportament nedefinit.

### 34.2.4 Nu poți pune `setjmp()` într-o expresie mai mare {#3424-you-cant-setjmp-in-a-larger-expression}

Adică nu poți face ceva de genul ăsta:

```c
if (x == 12 && setjmp(env) == 0) { ... }
```

E prea complex ca specificația să-l permită, din cauza mașinațiunilor care
trebuie să aibă loc la desfășurarea stivei și toate cele. Nu putem face
`longjmp()` înapoi într-o expresie complexă care a fost executată doar
parțial.

Deci există limite pentru cât de complexă poate fi expresia aceea.

- Poate fi întreaga expresie de control a condiției.

  ```c
  if (setjmp(env)) {...}
  ```

  ```c
  switch (setjmp(env)) {...}
  ```

- Poate fi parte dintr-o expresie relațională sau de egalitate, atâta timp
  cât celălalt operand e o constantă întreagă. Iar întregul e expresia de
  control a condiției.

  ```c
  if (setjmp(env) == 0) {...}
  ```

- Operandul unei operații NOT logic (`!`), aceasta fiind întreaga expresie
  de control.

  ```c
  if (!setjmp(env)) {...}
  ```

- O expresie de sine stătătoare, eventual cu cast la `void`.

  ```c
  setjmp(env);
  ```

  ```c
  (void)setjmp(env);
  ```

### 34.2.5 Când nu poți face `longjmp()`? {#3425-when-cant-you-longjmp}

E comportament nedefinit dacă:

- Nu ai apelat `setjmp()` mai devreme
- Ai apelat `setjmp()` din alt thread
- Ai apelat `setjmp()` în domeniul de vizibilitate al unui array de lungime
  variabilă (VLA), iar execuția a părăsit domeniul acelui VLA înainte să fie
  apelată `longjmp()`.
- Funcția care conține `setjmp()` s-a terminat înainte să fie apelată
  `longjmp()`.

La ultimul punct, „s-a terminat” include atât returnările normale din
funcție, cât și cazul în care un alt `longjmp()` a sărit înapoi „mai
devreme” în stiva de apeluri decât funcția în cauză.

### 34.2.6 Nu-i poți da `0` lui `longjmp()` {#3426-you-cant-pass-0-to-longjmp}

Dacă încerci să-i dai valoarea `0` lui `longjmp()`, ea o va schimba pe
tăcute în `1`.

Cum `setjmp()` returnează în final valoarea asta, iar faptul că `setjmp()`
returnează `0` are o semnificație specială, returnarea lui `0` e interzisă.

### 34.2.7 `longjmp()` și array-urile de lungime variabilă {#3427-longjmp-and-variable-length-arrays}

Dacă ești în domeniul de vizibilitate al unui VLA și faci `longjmp()` de
acolo, memoria alocată pentru VLA s-ar putea pierde (leak)[^3].

Același lucru se întâmplă dacă faci `longjmp()` înapoi peste orice funcții
anterioare care aveau VLA-uri încă în domeniul de vizibilitate.

Ăsta e un lucru care chiar m-a deranjat la VLA-uri – că poți scrie cod C
perfect legitim care risipește memorie. Dar, mă rog – nu eu răspund de
specificație.

[^1]: Atât „stack pointer” cât și „program counter” țin de arhitectura de
    dedesubt și de implementarea C, și nu fac parte din specificație.

[^2]: Raționamentul aici e că programul ar putea stoca o valoare temporar
    într-un *registru al procesorului* (CPU register) cât timp lucrează cu
    ea. În intervalul acela, registrul ține valoarea corectă, iar valoarea de
    pe stivă ar putea fi depășită. Apoi, mai târziu, valorile din registre ar
    fi suprascrise, iar modificările variabilei s-ar pierde.

[^3]: Adică să rămână alocată până la sfârșitul programului, fără vreo
    posibilitate de a o elibera.
