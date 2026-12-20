# 5 Pointeri – tremurați de frică! {#5-pointerscower-in-fear}

> *„Cum ajungi la Carnegie Hall?”*  
> *„Exersând!”*
>
> —Glumă din secolul XX, de origine necunoscută

Pointerii sunt unul dintre cele mai temute lucruri din limbajul C. De
fapt, sunt singurul lucru care face ca limbajul ăsta să fie cât de cât
dificil. Dar de ce?

Pentru că ei, sincer vorbind, pot face să urce șocuri electrice prin
tastatură și să-ți *sudeze* fizic brațele pe loc, pentru totdeauna,
condamnându-te la o viață la tastatură în acest limbaj din anii ’70!

Serios? Ei, nu chiar. Încerc doar să te pregătesc pentru succes.

În funcție de limbajul din care vii, s-ar putea să înțelegi deja
conceptul de *referințe*, în care o variabilă se referă la un obiect de un
anumit tip.

Aici e foarte asemănător, doar că în C trebuie să fim mai expliciți
despre când vorbim despre referință și când despre lucrul la care se
referă.

## 5.1 Memorie și variabile {#51-memory-and-variables}

Memoria calculatorului conține date de tot felul, nu? Va conține
`float`-uri, `int`-uri sau ce mai ai. Ca să fie ușor să te descurci cu
memoria, fiecare byte de memorie e identificat printr-un întreg. Acești
întregi cresc secvențial pe măsură ce urci prin memorie[^1]. Poți să-ți
imaginezi asta ca pe o grămadă de cutii numerotate, unde fiecare cutie
conține un byte[^2] de date. Sau ca pe un array mare în care fiecare
element conține un byte, dacă vii dintr-un limbaj cu array-uri. Numărul
care reprezintă fiecare cutie se numește *adresa* ei.

Ei bine, nu toate tipurile de date folosesc doar un byte. De exemplu, un
`int` are adesea patru bytes, la fel ca un `float`, dar chiar depinde de
sistem. Poți folosi operatorul `sizeof` ca să afli câți bytes de memorie
folosește un anumit tip.

```c
// %zu is the format specifier for type size_t

printf("an int uses %zu bytes of memory\n", sizeof(int));

// That prints "4" for me, but can vary by system.
```

> **Curiozități despre memorie**: Când ai un tip de date (cum e obișnuitul
> `int`) care folosește mai mult de un byte de memorie, byte-urile care alcătuiesc
> datele sunt întotdeauna unul lângă altul în memorie. Uneori sunt în
> ordinea la care te aștepți, alteori nu[^3]. Deși C nu garantează o
> anumită ordine în memorie (depinde de platformă), în general tot se
> poate scrie cod într-un fel independent de platformă, în care nici să nu
> trebuiască să te gândești la aceste ordini enervante ale byte-urilor.

Deci, *în fine*, dacă putem trece mai departe și să avem niște tobe și o
muzică prevestitoare de rău pentru definiția unui pointer: *un pointer e o
variabilă care conține o adresă*. Imaginează-ți în acest moment coloana
sonoră clasică din 2001: Odiseea spațială. Ba bum ba bum ba bum BAAAAH!

Ok, poate am exagerat puțin aici, nu? Nu e prea mult mister în jurul
pointerilor. Sunt adresa unor date. Exact cum o variabilă `int` poate
conține valoarea `12`, o variabilă pointer poate conține adresa unor
date.

Asta înseamnă că toate lucrurile astea înseamnă același lucru, adică un
număr care reprezintă un punct în memorie:

- Index în memorie (dacă te gândești la memorie ca la un array mare)
- Adresă
- Locație

Le voi folosi pe rând, cu același sens. Și da, am aruncat *locație* acolo
pentru că niciodată nu ai destule cuvinte care înseamnă același lucru.

Iar o variabilă pointer conține acel număr de adresă. Exact cum o
variabilă `float` ar putea conține `3.14159`.

Imaginează-ți că ai o grămadă de bilețele Post-it® numerotate toate în
ordine cu adresa lor. (Primul e la indexul cu numărul `0`, următorul la
indexul `1` și așa mai departe.)

Pe lângă numărul care reprezintă poziția lor, poți scrie pe fiecare și un
alt număr ales de tine. Poate fi numărul de câini pe care îi ai. Sau
numărul de luni din jurul lui Marte…

…Sau *poate fi indexul altui bilețel Post-it!*

Dacă ai scris numărul de câini pe care îi ai, aceea e doar o variabilă
obișnuită. Dar dacă ai scris acolo indexul altui Post-it, *acela e un
pointer*. Arată spre celălalt bilețel!

O altă analogie ar putea fi cu adresele caselor. Poți avea o casă cu
anumite calități, curte, acoperiș de metal, panouri solare etc. Sau ai
putea avea adresa acelei case. Adresa nu e același lucru cu casa însăși.
Una e o casă în toată regula, iar cealaltă e doar câteva rânduri de text.
Dar adresa casei e un *pointer* către acea casă. Nu e casa însăși, dar îți
spune unde s-o găsești.

Și putem face același lucru în calculator cu datele. Poți avea o variabilă
de date care conține o valoare. Iar acea valoare se află în memorie la o
anumită adresă. Și ai putea avea o altă *variabilă pointer* care să
conțină adresa acelei variabile de date.

Nu e variabila de date însăși, dar, ca în cazul adresei unei case, ne
spune unde s-o găsim.

Când avem asta, spunem că avem un „pointer către” acele date. Și putem urma
pointerul ca să accesăm datele însele.

(Deși încă nu pare deosebit de util, totul devine indispensabil când e
folosit cu apeluri de funcții. Ai răbdare cu mine până ajungem acolo.)

Deci, dacă avem un `int`, să zicem, și vrem un pointer către el, ce vrem e
un mod de a obține adresa acelui `int`, nu? Până la urmă, pointerul
conține doar *adresa* datelor. Ce operator crezi că am folosi ca să aflăm
*adresa* lui `int`?

Ei bine, printr-o surpriză șocantă care probabil vine ca un șoc pentru
tine, blândule cititor, folosim operatorul `address-of` (adresa lui, care
se întâmplă să fie un ampersand: „`&`”) ca să aflăm adresa datelor.
Ampersand.

Așa că, pentru un exemplu rapid, vom introduce un nou *specificator de
format* pentru `printf()`, ca să poți afișa un pointer. Știi deja cum
`%d` afișează un întreg zecimal, nu? Ei bine, `%p` afișează un pointer.
Acum, pointerul ăsta va arăta ca un număr fără sens (și s-ar putea să fie
afișat în hexazecimal[^4] în loc de zecimal), dar e doar indexul din
memorie la care sunt stocate datele. (Sau indexul din memorie la care e
stocat primul byte al datelor, dacă datele au mai mulți bytes.) În
practic toate situațiile, inclusiv aceasta, valoarea efectivă a numărului
afișat nu e importantă pentru tine, iar eu o arăt aici doar ca să
demonstrez operatorul `address-of`.

```c numbers
#include <stdio.h>

int main(void)
{
    int i = 10;

    printf("The value of i is %d\n", i);
    printf("And its address is %p\n", (void *)&i);
}
```

> **Codul de mai sus conține un *cast***, prin care forțăm tipul expresiei
> `&i` să fie `void*`. Asta ca să nu arunce compilatorul un avertisment
> aici. Sunt lucruri pe care nu le-am acoperit încă, așa că deocamdată
> ignoră pur și simplu `(void*)` din codul de mai sus și prefă-te că nu e
> acolo.

Pe calculatorul meu, asta afișează:

```text
The value of i is 10
And its address is 0x7ffddf7072a4
```

Dacă ești curios, acel număr hexazecimal e 140.727.326.896.068 în
zecimal (baza 10, exact ca cea pe care o folosea bunica). Acesta e indexul
din memorie la care sunt stocate datele variabilei `i`. E adresa lui `i`.
E locația lui `i`. E un pointer către `i`.

> **Stai – ai 140 de terabytes de RAM?** Da! Tu n-ai? Dar mint de stau
> munții; bineînțeles că n-am (în jurul lui 2024). Calculatoarele moderne
> folosesc o tehnologie miraculoasă numită [memorie
> virtuală](https://en.wikipedia.org/wiki/Virtual_memory)[^5], care le face
> pe procese să creadă că au tot spațiul de memorie al calculatorului doar
> pentru ele, indiferent câtă memorie RAM fizică e în spate. Așa că, deși
> adresa era acel număr uriaș, ea e mapată la o adresă de memorie fizică
> mai mică de sistemul de memorie virtuală al procesorului meu. Acest
> calculator are 16 GB RAM (din nou, în jurul lui 2024, dar folosesc
> Linux, așa că e din belșug). Terabytes de RAM? Sunt profesor, nu un
> miliardar de la dot-com. Nimic din toate astea nu e ceva de care
> trebuie să ne facem griji, cu excepția părții în care eu nu sunt
> fenomenal de bogat.

E un pointer pentru că îți spune unde e `i` în memorie. Ca o adresă de
acasă scrisă pe un petic de hârtie, care îți spune unde poți găsi o
anumită casă, acest număr ne indică unde în memorie putem găsi valoarea
lui `i`. Arată spre `i`.

Din nou, în general nu ne pasă cu adevărat care e numărul exact al
adresei. Ne pasă doar că e un pointer către `i`.

## 5.2 Tipuri de pointeri {#52-pointer-types}

Deci… toate astea sunt foarte frumoase. Acum poți să iei cu succes adresa
unei variabile și s-o afișezi pe ecran. Ceva de trecut în CV, nu? Acum e
momentul în care mă apuci de ceafă și mă întrebi politicos la ce naiba
sunt buni pointerii.

Excelentă întrebare, și ajungem la ea imediat după aceste mesaje de la
sponsorul nostru.

```text
ACME ROBOTIC HOUSING UNIT CLEANING SERVICES. YOUR HOMESTEAD WILL BE
DRAMATICALLY IMPROVED OR YOU WILL BE TERMINATED. MESSAGE ENDS.
```

Bine ai revenit la un nou episod din Beej’s Guide. Când ne-am întâlnit
ultima dată vorbeam despre cum să folosim pointerii. Ei bine, ce vom face
e să stocăm un pointer într-o variabilă, ca să-l putem folosi mai târziu.
Poți recunoaște *tipul pointer* pentru că există un asterisc (`*`) înainte
de numele variabilei și după tipul ei:

```c numbers
int main(void)
{
    int i;  // i's type is "int"
    int *p; // p's type is "pointer to an int", or "int-pointer"
}
```

Hei, deci avem aici o variabilă care e de tip pointer și care poate arăta
spre alți `int`. Adică poate conține adresa altor `int`. Știm că arată
spre `int`-uri, pentru că e de tipul `int*` (citit „int-pointer”).

Când faci o atribuire într-o variabilă pointer, tipul din partea dreaptă a
atribuirii trebuie să fie același cu tipul variabilei pointer. Din
fericire pentru noi, când iei adresa (`address-of`) unei variabile, tipul
rezultat e un pointer către tipul acelei variabile, așa că atribuiri ca
următoarea sunt perfecte:

```c
int i;
int *p;  // p is a pointer, but is uninitialized and points to garbage

p = &i;  // p is assigned the address of i--p now "points to" i
```

În stânga atribuirii avem o variabilă de tip pointer-către-`int` (`int*`), iar
în partea dreaptă avem o expresie de tip pointer-către-`int`, pentru că `i`
e un `int` (pentru că adresa unui `int` îți dă un pointer către `int`).
Adresa unui lucru poate fi stocată într-un pointer către acel lucru.

Ai prins? Știu că încă nu prea are mult sens, pentru că n-ai văzut o
folosire reală a variabilei pointer, dar facem pași mici aici, ca să nu
se piardă nimeni. Așa că acum hai să-ți facem cunoștință cu operatorul
anti-adresă. E cam cum ar fi `address-of` în Lumea Bizarro (Bizarro
World).

## 5.3 Dereferențierea {#53-dereferencing}

Te poți gândi la o variabilă pointer ca la ceva care *se referă* la o
altă variabilă arătând spre ea. Rar o să auzi pe cineva din lumea C
vorbind despre „a se referi” sau despre „referințe”, dar aduc vorba doar
ca numele acestui operator să aibă puțin mai mult sens.

Când ai un pointer către o variabilă (aproximativ „o referință la o
variabilă”), poți folosi variabila originală prin pointer,
*dereferențiind* pointerul. (Te poți gândi la asta ca la
„de-pointerizarea” pointerului, dar nimeni nu spune vreodată
„de-pointerizare”.)

Revenind la analogia noastră, asta seamănă vag cu a te uita la adresa unei
case și apoi a merge la acea casă.

Acum, ce vreau să spun prin „obții acces la variabila originală”? Ei
bine, dacă ai o variabilă numită `i` și ai un pointer către `i` numit `p`,
poți folosi pointerul dereferențiat `p` *exact ca și cum ar fi variabila
originală `i`*!

Aproape că știi destul ca să te descurci cu un exemplu. Ultima
informație de care ai nevoie e de fapt asta: care e operatorul de
dereferențiere? De fapt se numește *operator de indirectare*, pentru că
accesezi valorile indirect, prin pointer. Și e tot asteriscul: `*`. Acum,
nu-l confunda cu asteriscul pe care l-ai folosit mai devreme în
declarația pointerului. Sunt același caracter, dar au sensuri diferite în
contexte diferite[^6].

Iată un exemplu în toată regula:

```c numbers
#include <stdio.h>

int main(void)
{
    int i;
    int *p;  // this is NOT a dereference--this is a type "int*"

    p = &i;  // p now points to i, p holds address of i

    i = 10;  // i is now 10
    *p = 20; // the thing p points to (namely i!) is now 20!!

    printf("i is %d\n", i);   // prints "20"
    printf("i is %d\n", *p);  // "20"! dereference-p is the same as i!
}
```

Ține minte că `p` conține adresa lui `i`, cum vezi acolo unde am făcut
atribuirea lui `p`, pe linia 8. Ce face operatorul de indirectare e să-i
spună calculatorului să *folosească obiectul spre care arată pointerul*
în loc să folosească pointerul însuși. Așa, l-am transformat pe `*p` într-un
fel de alias (alt nume) pentru `i`.

Grozav, dar *de ce*? De ce să faci toate astea?

## 5.4 Transmiterea pointerilor ca argumente {#54-passing-pointers-as-arguments}

Cam pe acum te gândești că știi o grămadă despre pointeri, dar că nu ai
absolut nicio aplicație, nu? Adică, la ce bun `*p` dacă ai putea să spui
pur și simplu `i`?

Ei bine, prietene, adevărata putere a pointerilor intră în joc când începi
să-i transmiți funcțiilor. De ce e asta așa mare lucru? Poate îți amintești
de mai devreme că puteai transmite tot felul de argumente funcțiilor și că
ele erau copiate conștiincios în parametri, iar apoi puteai manipula
copiile locale ale acelor variabile din interiorul funcției, iar apoi
puteai returna o singură valoare.

Dar dacă ai vrea să aduci înapoi din funcție mai mult de o singură bucată
de date? Adică poți returna doar un lucru, nu? Ce-ar fi să răspund la
întrebarea asta cu o altă întrebare? …Ăă, cu două întrebări?

Ce se întâmplă când transmiți un pointer ca argument unei funcții? Ajunge
o copie a pointerului în parametrul corespunzător? *Pe bune că da.* Îți
amintești cum o tot țineam una și bună mai devreme că *FIECARE ARGUMENT
ÎN PARTE* e copiat în parametri și că funcția folosește o copie a
argumentului? Ei bine, la fel e și aici. Funcția va primi o copie a
pointerului.

Dar, și asta e partea isteață: vom fi pregătit dinainte pointerul ca să
arate spre o variabilă… iar apoi funcția își poate dereferenția copia
pointerului ca să ajungă înapoi la variabila originală! Funcția nu poate
vedea variabila însăși, dar poate foarte bine să dereferențieze un pointer
către acea variabilă!

E ca și cum ai scrie o adresă de acasă pe o bucată de hârtie și apoi ai
copia-o pe o altă bucată de hârtie. Acum ai *doi* pointeri către acea casă și
amândoi sunt la fel de buni ca să te ducă la casa însăși.

În cazul unui apel de funcție, una dintre copii e stocată într-o variabilă
pointer din domeniul de vizibilitate al apelantului, iar cealaltă e
stocată într-o variabilă pointer care e parametrul funcției.

Exemplu! Hai să revedem vechea noastră funcție `increment()`, dar de data
asta s-o facem să incrementeze cu adevărat valoarea de afară, din apelant.

```c numbers
#include <stdio.h>

void increment(int *p)  // note that it accepts a pointer to an int
{
    *p = *p + 1;        // add one to the thing p points to
}

int main(void)
{
    int i = 10;
    int *j = &i;  // note the address-of; turns it into a pointer to i

    printf("i is %d\n", i);        // prints "10"
    printf("i is also %d\n", *j);  // prints "10"

    increment(j);                  // j is an int*--to i

    printf("i is %d\n", i);        // prints "11"!
}
```

Ok! Sunt câteva lucruri de văzut aici… nu în ultimul rând faptul că
funcția `increment()` primește ca argument un `int*`. În apel îi transmitem
un `int*`, transformând variabila `int` `i` într-un `int*` cu operatorul
`address-of`. (Ține minte, un pointer conține o adresă, așa că facem
pointeri către variabile trecându-le prin operatorul `address-of`.)

Funcția `increment()` primește o copie a pointerului. Atât pointerul
original `j` (din `main()`), cât și copia acelui pointer, `p` (parametrul
din `increment()`), arată spre aceeași adresă, și anume cea care conține
valoarea `i`. (Din nou, prin analogie, ca două bucăți de hârtie pe care e
scrisă aceeași adresă de acasă.) Dereferențiind oricare dintre ei poți
modifica variabila originală `i`! Funcția poate modifica o variabilă din
alt domeniu de vizibilitate! Tare de tot!

Exemplul de mai sus se scrie adesea mai concis, folosind `address-of`
direct în lista de argumente a apelului:

```c
printf("i is %d\n", i);  // prints "10"
increment(&i);
printf("i is %d\n", i);  // prints "11"!
```

Ca regulă generală, dacă vrei ca funcția să modifice lucrul pe care i-l
transmiți, astfel încât să vezi rezultatul, va trebui să transmiți un
pointer către acel lucru.

## 5.5 Pointerul `NULL` {#55-the-null-pointer}

Orice variabilă pointer, de orice tip de pointer, poate primi o valoare
specială numită `NULL`. Asta arată că pointerul nu arată spre nimic.

```c
int *p;

p = NULL;
```

Cum nu arată spre o valoare, dereferențierea lui e comportament nedefinit
și probabil se va termina cu o prăbușire a programului:

```c
int *p = NULL;

*p = 12;  // CRASH or SOMETHING PROBABLY BAD. BEST AVOIDED.
```

Deși a fost numit [greșeala de un miliard de dolari de către
creatorul lui](https://en.wikipedia.org/wiki/Null_pointer#History)[^7],
pointerul `NULL` e o bună [valoare
santinelă](https://en.wikipedia.org/wiki/Sentinel_value)[^8] și un
indicator general că un pointer n-a fost încă inițializat.

(Desigur, ca și alte variabile, pointerul arată spre gunoi dacă nu-i
atribui explicit să arate spre o adresă sau spre `NULL`.)

## 5.6 O notă despre declararea pointerilor {#56-a-note-on-declaring-pointers}

Sintaxa pentru declararea unui pointer poate deveni un pic ciudată. Hai să
ne uităm la exemplul ăsta:

```c
int a;
int b;
```

Putem să le strângem pe o singură linie, nu?

```c
int a, b;  // Same thing
```

Deci `a` și `b` sunt amândouă `int`-uri. Nicio problemă.

Dar ce zici de asta?

```c
int a;
int *p;
```

Putem face din asta o singură linie? Putem. Dar unde se pune `*`?

Regula e că `*` se pune în fața oricărei variabile care e de tip pointer.
Adică, în exemplul ăsta, `*` *nu* face parte din `int`. Face parte din
variabila `p`.

Ținând cont de asta, putem scrie:

```c
int a, *p;  // Same thing
```

E important de reținut că linia următoare *nu* declară doi pointeri:

```c
int *p, q;  // p is a pointer to an int; q is just an int.
```

Asta poate arăta deosebit de înșelător dacă programatorul scrie
următoarea linie de cod (validă), care face exact același lucru ca cea de
mai sus.

```c
int* p, q;  // p is a pointer to an int; q is just an int.
```

Așa că uită-te la asta și stabilește care variabile sunt pointeri și care
nu:

```c
int *a, b, c, *d, e, *f, g, h, *i;
```

Las răspunsul într-o notă de subsol[^9].

## 5.7 `sizeof` și pointerii {#57-sizeof-and-pointers}

Doar un pic de sintaxă aici, care s-ar putea să te încurce și pe care s-ar
putea s-o vezi din când în când.

Amintește-ți că `sizeof` lucrează pe *tipul* expresiei.

```c
int *p;

// Prints size of an 'int'
printf("%zu\n", sizeof(int));

// p is type 'int *', so prints size of 'int*'
printf("%zu\n", sizeof p);

// *p is type 'int', so prints size of 'int'
printf("%zu\n", sizeof *p);
```

S-ar putea să vezi prin lume cod cu acel ultim `sizeof`. Ține minte doar
că `sizeof` ține de tipul expresiei, nu de variabilele din expresie.

[^1]: De obicei. Sunt sigur că există excepții pe undeva, prin coridoarele
    întunecate ale istoriei calculatoarelor.

[^2]: Un byte e un număr format din cel mult 8 cifre binare, sau, pe scurt,
    *biți*. Asta înseamnă că, în cifre zecimale, exact ca cele pe care le
    folosea bunica, poate conține un număr fără semn între 0 și 255,
    inclusiv.

[^3]: Ordinea în care vin byte-urile se numește *endianness*-ul numărului.
    Suspecții obișnuiți sunt *big-endian* (cu byte-ul cel mai semnificativ
    primul) și *little-endian* (cu byte-ul cel mai semnificativ ultimul)
    sau, mai rar în ziua de azi, *mixed-endian* (cu byte-urile cele mai
    semnificative în altă parte).

[^4]: Adică baza 16, cu cifrele 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D,
    E și F.

[^5]: <https://en.wikipedia.org/wiki/Virtual_memory>

[^6]: Și asta nu e tot! E folosit în `/*comments*/`, la înmulțire și în
    prototipurile de funcții cu array-uri de lungime variabilă! E același
    `*`, dar contextul îi dă sensuri diferite.

[^7]: <https://en.wikipedia.org/wiki/Null_pointer#History>

[^8]: <https://en.wikipedia.org/wiki/Sentinel_value>

[^9]: Variabilele de tip pointer sunt `a`, `d`, `f` și `i`, pentru că ele
    au `*` în față.
