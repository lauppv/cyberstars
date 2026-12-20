# 22 Tipuri enumerate: `enum` {#22-enumerated-types-enum}

C ne oferă încă un mod de a avea valori întregi constante cu nume: `enum`.

De exemplu:

```c
enum {
  ONE=1,
  TWO=2
};

printf("%d %d", ONE, TWO);  // 1 2
```

În unele privințe, poate fi mai bun – sau doar diferit – decât folosirea
unui `#define`. Diferențele principale:

- `enum`-urile pot fi doar tipuri întregi.
- `#define` poate defini absolut orice.
- `enum`-urile sunt adesea afișate în debugger prin numele lor simbolic.
- Numerele definite cu `#define` apar doar ca numere brute, la care e mai
  greu să știi ce înseamnă când faci debugging.

Cum sunt tipuri întregi, pot fi folosite oriunde pot fi folosiți întregi,
inclusiv în dimensiunile array-urilor și în instrucțiunile `case`.

Hai să le luăm mai pe larg la puricat.

## 22.1 Comportamentul lui `enum` {#221-behavior-of-enum}

### 22.1.1 Numerotarea {#2211-numbering}

`enum`-urile sunt numerotate automat, dacă nu le dai tu alte valori.

Implicit, încep de la `0` și cresc automat de acolo:

```c
enum {
    SHEEP,  // Value is 0
    WHEAT,  // Value is 1
    WOOD,   // Value is 2
    BRICK,  // Value is 3
    ORE     // Value is 4
};

printf("%d %d\n", SHEEP, BRICK);  // 0 3
```

Poți impune anumite valori întregi, cum am văzut mai devreme:

```c
enum {
  X=2,
  Y=18,
  Z=-2
};
```

Duplicatele nu sunt o problemă:

```c
enum {
  X=2,
  Y=2,
  Z=2
};
```

dacă valorile sunt omise, numerotarea continuă să crească, în sens pozitiv,
de la ultima valoare specificată. De exemplu:

```c
enum {
  A,    // 0, default starting value
  B,    // 1
  C=4,  // 4, manually set
  D,    // 5
  E,    // 6
  F=3,  // 3, manually set
  G,    // 4
  H     // 5
}
```

### 22.1.2 Virgulele de la final {#2212-trailing-commas}

Asta e perfect în regulă, dacă ăsta e stilul tău:

```c
enum {
  X=2,
  Y=18,
  Z=-2,   // <-- Trailing comma
};
```

A devenit mai populară în limbajele din ultimele decenii, așa că s-ar putea
să te bucuri s-o vezi.

### 22.1.3 Domeniul de vizibilitate {#2213-scope}

Domeniul de vizibilitate al `enum`-urilor e cel la care te-ai aștepta. Dacă
sunt în domeniul de vizibilitate de fișier, tot fișierul le poate vedea.
Dacă sunt într-un bloc, sunt locale acelui bloc.

E foarte des întâlnit ca `enum`-urile să fie definite în fișiere header,
ca să poată fi incluse cu `#include` în domeniul de vizibilitate de
fișier.

### 22.1.4 Stilul {#2214-style}

Cum ai observat, e obișnuit ca simbolurile unui `enum` să fie declarate cu
majuscule (și cu underscore-uri).

Nu e o cerință, dar e un obicei foarte, foarte des întâlnit.

## 22.2 `enum`-ul tău e un tip {#222-your-enum-is-a-type}

Ăsta e un lucru important de știut despre `enum`: e un tip, la fel cum un
`struct` e un tip.

Le poți da un nume de etichetă (tag), ca să te poți referi mai târziu la
tip și să declari variabile de acel tip.

Acum, cum `enum`-urile sunt tipuri întregi, de ce să nu folosești pur și
simplu `int`?

În C, cel mai bun motiv e claritatea codului – e un mod frumos, cu tipuri,
de a-ți descrie gândirea în cod. C (spre deosebire de C++) nu impune de
fapt ca valorile să fie în intervalul unui anumit `enum`.

Hai să facem un exemplu în care declarăm o variabilă `r` de tipul `enum resource`, care poate conține acele valori:

```c
// Named enum, type is "enum resource"

enum resource {
    SHEEP,
    WHEAT,
    WOOD,
    BRICK,
    ORE
};

// Declare a variable "r" of type "enum resource"

enum resource r = BRICK;

if (r == BRICK) {
    printf("I'll trade you a brick for two sheep.\n");
}
```

Desigur, poți să le faci și `typedef`, deși mie personal nu-mi place.

```c
typedef enum {
    SHEEP,
    WHEAT,
    WOOD,
    BRICK,
    ORE
} RESOURCE;

RESOURCE r = BRICK;
```

O altă scurtătură, legală dar rară, e să declari variabile atunci când
declari `enum`-ul:

```c
// Declare an enum and some initialized variables of that type:

enum {
    SHEEP,
    WHEAT,
    WOOD,
    BRICK,
    ORE
} r = BRICK, s = WOOD;
```

Îi poți da `enum`-ului și un nume, ca să-l poți folosi mai târziu, ceea ce
probabil vrei să faci în majoritatea cazurilor:

```c
// Declare an enum and some initialized variables of that type:

enum resource {   // <-- type is now "enum resource"
    SHEEP,
    WHEAT,
    WOOD,
    BRICK,
    ORE
} r = BRICK, s = WOOD;
```

Pe scurt, `enum`-urile sunt un mod grozav de a scrie cod frumos, curat, cu
domeniu de vizibilitate și cu tipuri.
