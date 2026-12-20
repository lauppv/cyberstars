# 8 Struct-uri {#8-structs}

În C avem ceva numit `struct`, care e un tip pe care îl poate defini
utilizatorul și care ține mai multe bucăți de date, posibil de tipuri diferite.

E un mod comod de a strânge mai multe variabile într-una singură. Asta poate fi
avantajos când dai variabile funcțiilor (așa trebuie să dai doar una în loc de
mai multe) și util ca să organizezi datele și să faci codul mai ușor de citit.

Dacă vii dintr-un alt limbaj, s-ar putea să fii obișnuit cu ideea de *clase* și
*obiecte*. Astea nu există în C, nativ[^1]. Te poți gândi la un `struct` ca la o
clasă care are doar membri de date, fără metode.

## 8.1 Cum declari un struct {#81-declaring-a-struct}

Poți declara un `struct` în codul tău așa:

```c
struct car {
    char *name;
    float price;
    int speed;
};
```

De obicei asta se face în domeniul de vizibilitate global, în afara oricărei
funcții, ca `struct`-ul să fie disponibil peste tot.

Când faci asta, creezi un *tip* nou. Numele complet al tipului este
`struct car`. (Nu doar `car` – așa nu merge.)

Încă nu există variabile de tipul ăsta, dar putem declara câteva:

```c
struct car saturn;  // Variable "saturn" of type "struct car"
```

Și acum avem o variabilă neinițializată `saturn`[^2] de tipul `struct car`.

Ar trebui s-o inițializăm! Dar cum setăm valorile câmpurilor ei, unul câte unul?

Ca în multe alte limbaje care l-au furat de la C, vom folosi operatorul punct
(`.`) ca să accesăm fiecare câmp.

```c
saturn.name = "Saturn SL/2";
saturn.price = 15999.99;
saturn.speed = 175;

printf("Name:           %s\n", saturn.name);
printf("Price (USD):    %f\n", saturn.price);
printf("Top Speed (km): %d\n", saturn.speed);
```

Acolo, pe primele linii, setăm valorile din `struct car`, iar în bucata
următoare afișăm valorile alea.

## 8.2 Inițializarea struct-urilor {#82-struct-initializers}

Exemplul din secțiunea anterioară a fost cam greoi. Trebuie să existe un mod
mai bun de a inițializa variabila aia de tip `struct`!

Poți face asta cu o inițializare, punând valorile câmpurilor *în ordinea în care
apar în `struct`* atunci când definești variabila. (Asta nu merge după ce
variabila a fost definită – trebuie să se întâmple în definiție.)

```c
struct car {
    char *name;
    float price;
    int speed;
};

// Now with an initializer! Same field order as in the struct declaration:
struct car saturn = {"Saturn SL/2", 16000.99, 175};

printf("Name:      %s\n", saturn.name);
printf("Price:     %f\n", saturn.price);
printf("Top Speed: %d km\n", saturn.speed);
```

Faptul că câmpurile din inițializare trebuie să fie în aceeași ordine e un pic
ciudat. Dacă cineva schimbă ordinea în `struct car`, ar putea strica tot restul
codului!

Putem fi mai preciși în inițializări:

```c
struct car saturn = {.speed=175, .name="Saturn SL/2"};
```

Acum nu mai depinde de ordinea din declarația `struct`-ului. Ceea ce e un cod
mai sigur, cu siguranță.

La fel ca la inițializarea array-urilor, câmpurile care lipsesc din inițializare
sunt inițializate cu zero (în cazul ăsta, ar fi vorba de `.price`, pe care l-am
omis).

## 8.3 Cum dai struct-uri funcțiilor {#83-passing-structs-to-functions}

Ai câteva variante ca să dai un `struct` unei funcții.

1.  Dai `struct`-ul.
2.  Dai un pointer către `struct`.

Amintește-ți că atunci când dai ceva unei funcții, se face o *copie* a acelui
lucru cu care lucrează funcția, fie că e o copie a unui pointer, a unui `int`, a
unui `struct` sau a orice altceva.

Sunt în principiu două cazuri în care ai vrea să dai un pointer către
`struct`:

1.  Ai nevoie ca funcția să poată face modificări în `struct`-ul primit și ca
    modificările alea să se vadă la cel care a apelat-o.
2.  `struct`-ul e destul de mare și e mai scump să-l copiezi pe stivă decât să
    copiezi doar un pointer[^3].

Din aceste două motive, e mult mai des întâlnit să dai unei funcții un pointer
către un `struct`, deși nu e deloc interzis să dai chiar `struct`-ul.

Hai să încercăm să dăm un pointer, făcând o funcție care îți permite să setezi
câmpul `.price` al lui `struct car`:

```c numbers
#include <stdio.h>

struct car {
    char *name;
    float price;
    int speed;
};

int main(void)
{
    struct car saturn = {.speed=175, .name="Saturn SL/2"};

    // Pass a pointer to this struct car, along with a new,
    // more realistic, price:
    set_price(&saturn, 799.99);

    printf("Price: %f\n", saturn.price);
}
```

Ar trebui să-ți poți da seama care e semnătura funcției `set_price()` doar
uitându-te la tipurile argumentelor pe care le avem acolo.

`saturn` e un `struct car`, deci `&saturn` trebuie să fie adresa lui
`struct car`, adică un pointer către un `struct car`, mai precis un
`struct car*`.

Iar `799.99` e un `float`.

Deci declarația funcției trebuie să arate așa:

```c
void set_price(struct car *c, float new_price)
```

Trebuie doar să scriem corpul. O încercare ar putea fi:

```c
void set_price(struct car *c, float new_price) {
    c.price = new_price;  // ERROR!!
}
```

Asta nu va merge, pentru că operatorul punct merge doar pe `struct`-uri… nu
merge pe *pointeri* către `struct`-uri.

Bine, atunci putem dereferenția variabila `c`, ca să scăpăm de pointer și să
ajungem la `struct`-ul propriu-zis. Dereferențierea unui `struct car*` ne dă
`struct car`-ul către care arată pointerul, pe care ar trebui să putem folosi
operatorul punct:

```c
void set_price(struct car *c, float new_price) {
    (*c).price = new_price;  // Works, but is ugly and non-idiomatic :(
}
```

Și merge! Dar e cam stângaci să scrii toate parantezele alea și asteriscul. C
are un pic de zahăr sintactic, numit *operatorul săgeată*, care ajută la asta.

## 8.4 Operatorul săgeată {#84-the-arrow-operator}

Operatorul săgeată te ajută să te referi la câmpuri prin pointeri către
`struct`-uri.

```c
void set_price(struct car *c, float new_price) {
    // (*c).price = new_price;  // Works, but non-idiomatic :(
    //
    // The line above is 100% equivalent to the one below:

    c->price = new_price;  // That's the one!
}
```

Deci, când accesăm câmpuri, când folosim punctul și când folosim săgeata?

- Dacă ai un `struct`, folosește punctul (`.`).
- Dacă ai un pointer către un `struct`, folosește săgeata (`->`).

## 8.5 Cum copiezi și returnezi `struct`-uri {#85-copying-and-returning-structs}

Uite una ușoară pentru tine!

Pur și simplu atribui unul altuia!

```c
struct car a, b;

b = a;  // Copy the struct
```

Iar când o funcție returnează un `struct` (spre deosebire de un pointer către
unul), se face tot o copie asemănătoare în variabila care îl primește.

Nu e o „copie în adâncime” (deep copy)[^4]. Toate câmpurile sunt copiate așa
cum sunt, inclusiv pointerii către diverse lucruri.

## 8.6 Cum compari `struct`-uri {#86-comparing-structs}

Există un singur mod sigur de a face asta: compari fiecare câmp, pe rând.

Ai putea crede că poți folosi
[`memcmp()`](https://beej.us/guide/bgclr/html/split/stringref.html#man-strcmp)[^5],
dar asta nu ține cont de eventualii [bytes de
padding](structs-ii-more-fun-with-structs.md#205-padding-bytes) care s-ar putea
afla acolo.

Dacă golești mai întâi `struct`-ul, punându-l pe zero cu
[`memset()`](https://beej.us/guide/bgclr/html/split/stringref.html#man-memset)[^6],
atunci *s-ar putea* să meargă, deși pot exista elemente ciudate care [s-ar putea
să nu se compare cum te
aștepți](https://stackoverflow.com/questions/141720/how-do-you-compare-structs-for-equality-in-c)[^7].

[^1]: Deși în C elementele individuale din memorie, cum ar fi `int`-urile, sunt
    numite „obiecte”, ele nu sunt obiecte în sensul programării orientate pe
    obiecte.

[^2]: Saturn a fost o marcă populară de mașini economice din Statele Unite,
    până când a fost scoasă din afaceri de criza din 2008, spre tristețea
    noastră, a fanilor.

[^3]: Un pointer are probabil 8 bytes pe un sistem pe 64 de biți.

[^4]: O *copie în adâncime* urmărește pointerii din `struct` și copiază și
    datele către care arată ei. O *copie superficială* (shallow copy) copiază
    doar pointerii, dar nu și lucrurile către care arată. C nu vine cu nicio
    funcționalitate predefinită de copiere în adâncime.

[^5]: <https://beej.us/guide/bgclr/html/split/stringref.html#man-strcmp>

[^6]: <https://beej.us/guide/bgclr/html/split/stringref.html#man-memset>

[^7]: <https://stackoverflow.com/questions/141720/how-do-you-compare-structs-for-equality-in-c>
