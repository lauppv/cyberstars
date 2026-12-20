# 13 Domeniul de vizibilitate {#13-scope}

Domeniul de vizibilitate (scope) e despre ce variabile se văd în ce
contexte.

## 13.1 Domeniul de vizibilitate de bloc {#131-block-scope}

Ăsta e domeniul de vizibilitate al aproape tuturor variabilelor pe care le
definesc programatorii. Include ce alte limbaje ar numi „domeniu de
vizibilitate de funcție” (function scope), adică variabilele declarate în
interiorul funcțiilor.

Regula de bază e că, dacă ai declarat o variabilă într-un bloc delimitat de
acolade (squirrelly braces), domeniul de vizibilitate al variabilei e blocul
acela.

Dacă există un bloc în interiorul altui bloc, atunci variabilele declarate
în blocul *interior* sunt locale acelui bloc și nu pot fi văzute în
domeniul de vizibilitate exterior.

Odată ce domeniul de vizibilitate al unei variabile se termină, variabila nu
mai poate fi folosită și poți considera că valoarea ei s-a dus în marele
[coș de biți](https://en.wikipedia.org/wiki/Bit_bucket)[^1] (bit bucket)
din cer.

Un exemplu cu domenii de vizibilitate imbricate:

```c numbers
#include <stdio.h>

int main(void)
{
    int a = 12;         // Local to outer block, but visible in inner block

    if  (a == 12) {
        int b = 99;     // Local to inner block, not visible in outer block

        printf("%d %d\n", a, b);  // OK: "12 99"
    }

    printf("%d\n", a);  // OK, we're still in a's scope

    printf("%d\n", b);  // ILLEGAL, out of b's scope
}
```

### 13.1.1 Unde definești variabilele {#1311-where-to-define-variables}

Un alt lucru amuzant e că poți defini variabile oriunde în bloc, în limita
bunului-simț – au domeniul de vizibilitate al blocului, dar nu pot fi
folosite înainte să fie definite.

```c numbers
#include <stdio.h>

int main(void)
{
    int i = 0;

    printf("%d\n", i);     // OK: "0"

    //printf("%d\n", j);   // ILLEGAL--can't use j before it's defined

    int j = 5;

    printf("%d %d\n", i, j);   // OK: "0 5"
}
```

Istoric vorbind, C cerea ca toate variabilele să fie definite înaintea
oricărui cod din bloc, dar asta nu mai e cazul în standardul C99.

### 13.1.2 Ascunderea variabilelor {#1312-variable-hiding}

Dacă ai într-un domeniu de vizibilitate interior o variabilă cu același nume
ca una dintr-un domeniu exterior, cea din domeniul interior are prioritate
cât timp rulezi în domeniul interior. Adică o *ascunde* pe cea din domeniul
exterior pe toată durata ei de viață.

```c numbers
#include <stdio.h>

int main(void)
{
    int i = 10;

    {
        int i = 20;

        printf("%d\n", i);  // Inner scope i, 20 (outer i is hidden)
    }

    printf("%d\n", i);  // Outer scope i, 10
}
```

Poate ai observat în exemplul ăsta că am trântit pur și simplu un bloc
acolo, la linia 7, fără măcar o instrucțiune `for` sau `if` care să-l
pornească! E perfect legal. Uneori un programator vrea să grupeze o grămadă
de variabile locale pentru un calcul rapid și face asta, dar se vede rar.

## 13.2 Domeniul de vizibilitate de fișier {#132-file-scope}

Dacă definești o variabilă în afara unui bloc, variabila are *domeniu de
vizibilitate de fișier* (file scope). E vizibilă în toate funcțiile din
fișier care vin după ea și e împărțită între ele. (O excepție: dacă un bloc
definește o variabilă cu același nume, aceasta o va ascunde pe cea cu
domeniu de vizibilitate de fișier.)

E cel mai aproape de ce ai considera domeniu de vizibilitate „global” într-un
alt limbaj.

De exemplu:

```c numbers
#include <stdio.h>

int shared = 10;    // File scope! Visible to the whole file after this!

void func1(void)
{
    shared += 100;  // Now shared holds 110
}

void func2(void)
{
    printf("%d\n", shared);  // Prints "110"
}

int main(void)
{
    func1();
    func2();
}
```

Observă că, dacă `shared` ar fi declarată la sfârșitul fișierului, codul
nu s-ar compila. Trebuie declarată *înainte* ca vreo funcție s-o
folosească.

Există modalități de a modifica și mai mult lucrurile cu domeniu de
vizibilitate de fișier, și anume cu
[static](types-iv-qualifiers-and-specifiers.md#1622-static) și [extern](types-iv-qualifiers-and-specifiers.md#1623-extern),
dar despre astea vom vorbi mai târziu.

## 13.3 Domeniul de vizibilitate al buclei `for` {#133-for-loop-scope}

Chiar nu știu cum să-i spun, fiindcă C11 §6.8.5.3¶1 nu-i dă un nume ca
lumea. Am făcut-o deja de câteva ori în ghidul ăsta. E atunci când
declari o variabilă în prima clauză a unei bucle `for`:

```c
for (int i = 0; i < 10; i++)
    printf("%d\n", i);

printf("%d\n", i);  // ILLEGAL--i is only in scope for the for-loop
```

În exemplul ăsta, durata de viață a lui `i` începe în momentul în care e
definită și continuă pe toată durata buclei.

Dacă corpul buclei e cuprins într-un bloc, variabilele definite în bucla
`for` sunt vizibile din domeniul acela interior.

Asta dacă, bineînțeles, domeniul interior nu le ascunde. Exemplul ăsta
nebunesc afișează `999` de cinci ori:

```c numbers
#include <stdio.h>

int main(void)
{
    for (int i = 0; i < 5; i++) {
        int i = 999;  // Hides the i in the for-loop scope
        printf("%d\n", i);
    }
}
```

## 13.4 O notă despre domeniul de vizibilitate de funcție {#134-a-note-on-function-scope}

Specificația C chiar vorbește despre *domeniu de vizibilitate de funcție*
(function scope), dar îl folosește exclusiv pentru *etichete* (labels),
ceva despre care n-am vorbit încă. Mai multe despre asta altă dată.

[^1]: <https://en.wikipedia.org/wiki/Bit_bucket>
