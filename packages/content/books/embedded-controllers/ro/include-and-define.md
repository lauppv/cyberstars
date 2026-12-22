# Bits & Pieces: #include și #define {#bits--pieces-include-and-define}

## 18.1 Introducere {#181-introduction}

Bun venit la Bits & Pieces (nume cu lipici, nu?). Seria asta de capitole explorează diverse aspecte ale programării microcontrolerului Atmel AVR ATmega 328P prin placa Arduino Uno și bibliotecile ei. Accentul cade pe programarea IO (Input-Output, intrare-ieșire). Mai exact, ne vom uita la moduri de a scrie codul pentru interfața dintre Uno și circuitele externe. Aici vorbim doar despre cod; partea de hardware e tratată separat, la laborator. Vom explora codul IO folosit pentru citirea și scrierea porturilor digitale și analogice, ca să putem face lucruri precum citirea stării unor întrerupătoare, aprinderea LED-urilor, citirea unor date care variază continuu, cum ar fi forța sau temperatura, cronometrarea sau numărarea unor evenimente și controlul unor dispozitive precum motoarele. Cel mai simplu mod de a face toate astea este prin funcțiile de bibliotecă ce vin cu sistemul Arduino[^1]. Uneori însă, aceste funcții nu sunt destul de rapide sau de eficiente, ori trebuie să folosim o platformă care nu e Arduino. Din aceste motive, ne vom scufunda chiar în funcțiile de bibliotecă, să vedem cum funcționează. Pentru cei neinițiați, scotocitul prin codul sursă al unei biblioteci poate fi o treabă descurajantă, așa că gândește-te la Bits & Pieces ca la o serie de tururi ghidate prin părțile principale ale bibliotecii. Recunosc, probabil nu e la fel de distractiv ca, să zicem, o serie de tururi ghidate prin insulele tropicale din Pacificul de Sud, dar pentru taxa ta de școlarizare nu poți primi chiar orice. Și, deși nu prea încape îndoială că s-ar putea găsi utilizări interesante pentru controllerele embedded pe insulele cu pricina, o excursie de studiu *iese complet din discuție*.

Primele lucruri pe care trebuie să le examinăm sunt câteva fișiere include folosite des. Amintește-ți că fișierele include (numite și fișiere header, adică cele care se termină în „.h”) sunt folosite ca să adune la un loc prototipuri de funcții, referințe la variabile globale, definiții de structuri și acele minunate (și uneori derutante) `#define`-uri. Ține minte, limbajul C e destul de „slăbuț”, iar funcțiile pe care le apelăm sunt fie scrise de noi, fie vin dintr-o bibliotecă. Prototipurile funcțiilor se găsesc în fișierul header al bibliotecii. O întorsătură interesantă este că unele așa-zise funcții de bibliotecă nici nu sunt funcții. Sunt, de fapt, simple expandări inline prin `#define`-uri. Există multe biblioteci diferite, așa că, pentru a face viața și mai ușoară, sistemele conțin adesea un fișier include „principal”, cu directive care fac referire la alte fișiere include (măi, programatorii ăștia profesioniști caută mereu moduri de a face ca fiecare apăsare de tastă să conteze).

## 18.2 Lucruri universale, comune tuturor controllerelor {#182-universal-stuff-common-to-all-controllers}

Să începem cu cel mare: `arduino.h`. Iată primele câteva linii (unele părți au fost omise):

```c
#ifndef Arduino_h
#define Arduino_h

#include <stdlib.h>
#include <string.h>
#include <math.h>

#include <avr/pgmspace.h>
#include <avr/io.h>
#include <avr/interrupt.h>
#include "binary.h"
#define HIGH  0x1
#define LOW   0x0
#define true  0x1
#define false 0x0

#define INPUT        0x0
#define OUTPUT       0x1
#define INPUT_PULLUP 0x2

#define PI          3.1415926535897932384626433832795
#define HALF_PI     1.5707963267948966192313216916398
#define TWO_PI      6.283185307179586476925286766559
#define DEG_TO_RAD  0.017453292519943295769236907684886
#define RAD_TO_DEG 57.295779513082320876798154814105
```

Primele două linii previn o reintrare accidentală. Adică, dacă fișierul a fost deja inclus, nu va fi inclus din nou (dacă ar fi, ai primi o grămadă de erori de redefinire). După ele vedem o selecție de alte fișiere header de bibliotecă folosite des, apoi o serie de definiții de constante. Deocamdată, nimic prea ieșit din comun. Urmează o serie de lucruri care arată ca niște funcții, dar sunt expandări inline. Adică preprocesorul înlocuiește „apelul tău de funcție” cu o altă bucată de cod. Se face așa pentru că expandările inline nu au costul suplimentar al apelurilor de funcții, deci rulează mai repede și folosesc mai puțină memorie. Observă cum unele folosesc construcția ternară if/else, precum `min()`, iar altele folosesc constante definite cu puțin înainte (`radians()`). Unele, precum `noInterruprs()`, fac o substituție care, la rândul ei, va face încă o substituție (în cazul de față, „funcția” `cli()` se va transforma într-o singură instrucțiune în limbaj de asamblare, care oprește global întreruperile).

```c
#define min(a,b) ((a)<(b)?(a):(b))
#define max(a,b) ((a)>(b)?(a):(b))
#define abs(x)   ((x)>0?(x):-(x))
#define constrain(amt,low,high) ((amt)<(low)?(low):((amt)>(high)?(high):(amt)))
#define round(x)     ((x)>=0?(long)((x)+0.5):(long)((x)-0.5))
#define radians(deg) ((deg)*DEG_TO_RAD)
#define degrees(rad) ((rad)*RAD_TO_DEG)
#define sq(x)        ((x)*(x))

#define interrupts()   sei()
#define noInterrupts() cli()

#define clockCyclesPerMicrosecond() ( F_CPU / 1000000L )
```

Mai jos găsim câteva `typedef`-uri, și anume `uint8_t`, o prescurtare pentru un întreg fără semn pe 8 biți, adică un `unsigned char`. Acest `typedef` a fost scris în alt fișier header, dar observă că acum avem `typedef`-uri noi, bazate pe acel `typedef` original, în a treia și a patra linie! Astfel, un `unsigned char` poate fi declarat acum simplu, ca `boolean` sau `byte`, iar în final, un `unsigned int` poate fi declarat ca `word`.

```c
#define lowByte(w)  ((uint8_t) ((w) & 0xff))
#define highByte(w) ((uint8_t) ((w) >> 8))
typedef uint8_t boolean;
typedef uint8_t byte;
typedef unsigned int word;
```

Printre procedurile frecvente în programarea IO se numără verificarea, setarea și ștergerea anumitor biți din registre speciale. De obicei, asta se face cu operatorii matematici pe biți. De exemplu, dacă vrei să pui pe 1 bitul 0 al unui registru numit DDRB, lăsând intacți toți ceilalți biți, ai face un SAU pe biți cu 0x01, ca aici:

```c
DDRB = DDRB | 0x01;
```

Ai putea și să definești poziții anume pentru biți, așa:

```c
#define LEDBIT   0
#define MOTORBIT 1
#define ALARMBIT 2
```

Deci, dacă vrei să pui pe 1 bitul pentru motor, ai scrie:

```c
DDRB = DDRB | (0x01<<MOTORBIT);
```

Cu alte cuvinte, deplasează la stânga cu o poziție un 1 aflat pe poziția bitului zero (așa că bitul 1 ajunge high, nu bitul 0) și fă un SAU între el și conținutul registrului. E puțin greoi, dacă nu cumva îl transformi într-un apel de funcție:

```c
bitSet( DDRB, MOTORBIT );
```

Asta chiar e ușor și evident, așa că uită-te la liniile de mai jos:

```c
#define bitRead(value, bit) (((value) >> (bit)) & 0x01)
#define bitSet(value, bit) ((value) |= (1UL << (bit)))
#define bitClear(value, bit) ((value) &= ~(1UL << (bit)))
#define bitWrite(value, bit, bitvalue) (bitvalue ? bitSet(value, bit) : bitClear(value, bit))

#define bit(b) (1UL << (b))
```

Mai departe în fișier dăm peste o mulțime de prototipuri de funcții pentru lucruri pe care le vom folosi:

```c
void pinMode(uint8_t, uint8_t);
void digitalWrite(uint8_t, uint8_t);
int  digitalRead(uint8_t);
int  analogRead(uint8_t);
void analogReference(uint8_t mode);
void analogWrite(uint8_t, int);

unsigned long millis(void);
unsigned long micros(void);
void delay(unsigned long);
void setup(void);
void loop(void);
```

Ultimele două sunt deosebit de importante. Sistemul de dezvoltare Arduino are o funcție `main()` scrisă dinainte. Ea apelează `setup()` și `loop()`, așa că pe acestea le vom scrie ca puncte principale de intrare.

## 18.3 Lucruri specifice controllerului {#183-controller-specific-stuff}

Trecând la alte fișiere header, trebuie să ne amintim că într-o serie de procesoare precum AVR există zeci și zeci de modele. Fiecare dintre aceste controllere are alte capacități de memorie, alte posibilități IO și așa mai departe, deci trebuie să deosebim cumva controllerul pe care îl folosim, încercând totodată să păstrăm codul cât mai generic. În mod normal, asta se face creând fișiere header specifice pentru fiecare controller. IDE-ul îți dă apoi o opțiune ca să alegi ce controller folosești și definește pentru el, cu `#define`, un ID de controller (vezi lista din Arduino IDE, la *Tools>>Board*). Uită-te la următoarea bucată din `avr/io.h`:

```c
#ifndef _AVR_IO_H_
#define _AVR_IO_H_

#include <avr/sfr_defs.h>
```

Găsim o serie (uriașă) de include-uri condiționate, fiecare căutând acel unic simbol de procesor predefinit, setat de Arduino IDE:

```c
#if defined (__AVR_AT94K__)
#  include <avr/ioat94k.h>
#elif defined (__AVR_AT43USB320__)
#  include <avr/io43u32x.h>
#elif defined (__AVR_AT43USB355__)
#  include <avr/io43u35x.h>
```

… și tot așa, până ajungem la ATmega 328P pentru Arduino Uno:

```c
#elif defined (__AVR_ATmega328P__)
#  include <avr/iom328p.h>
```

… și continuăm până ajungem la sfârșit:

```c
#elif defined (__AVR_ATxmega256A3B__)
#  include <avr/iox256a3b.h>
#else
#  if !defined(__COMPILING_AVR_LIBC__)
#    warning "device type not defined"
#  endif
#endif

#include <avr/portpins.h>
#include <avr/common.h>
#include <avr/version.h>

#endif /* _AVR_IO_H_ */
```

Și ce e în `avr/iom328p.h`, întrebi? Include o mulțime de lucruri care ne vor face viața de programatori mult mai ușoară, cum ar fi definiții pentru porturi, registre și biți. Pe acestea le vom vedea iar și iar:

```c
#ifndef _AVR_IOM328P_H_
#define _AVR_IOM328P_H_ 1


/* Registers and associated bit numbers */
```

Acesta este un port de intrare pe 8 biți, cu biții lui

```c
#define PINB _SFR_IO8(0x03)
#define PINB0 0
#define PINB1 1
#define PINB2 2
#define PINB3 3
#define PINB4 4
#define PINB5 5
#define PINB6 6
#define PINB7 7
```

Acesta este un registru de direcție a datelor pe 8 biți, cu biții lui

```c
#define DDRB _SFR_IO8(0x04)
#define DDB0 0
#define DDB1 1
#define DDB2 2
#define DDB3 3
#define DDB4 4
#define DDB5 5
#define DDB6 6
#define DDB7 7
```

Acesta este un port de ieșire pe 8 biți, cu biții lui

```c
#define PORTB _SFR_IO8(0x05)
#define PORTB0 0
#define PORTB1 1
#define PORTB2 2
#define PORTB3 3
#define PORTB4 4
#define PORTB5 5
#define PORTB6 6
#define PORTB7 7
```

…și tot așa pentru porturile C și D. Acum, bunătățile pentru convertorul analog-digital (ADC):

```c
#ifndef __ASSEMBLER__
#define ADC     _SFR_MEM16(0x78)
#endif
#define ADCW    _SFR_MEM16(0x78)

#define ADCL _SFR_MEM8(0x78)
#define ADCL0 0
#define ADCL1 1
#define ADCL2 2
#define ADCL3 3
#define ADCL4 4
#define ADCL5 5
#define ADCL6 6
#define ADCL7 7


#define ADCH _SFR_MEM8(0x79)
#define ADCH0 0
#define ADCH1 1
#define ADCH2 2
#define ADCH3 3
#define ADCH4 4
#define ADCH5 5
#define ADCH6 6
#define ADCH7 7

#define ADCSRA _SFR_MEM8(0x7A)
#define ADPS0 0
#define ADPS1 1
#define ADPS2 2
#define ADIE 3
#define ADIF 4
#define ADATE 5
#define ADSC 6
#define ADEN 7

#define ADCSRB _SFR_MEM8(0x7B)
#define ADTS0 0
#define ADTS1 1
#define ADTS2 2
#define ACME 6

#define ADMUX _SFR_MEM8(0x7C)
#define MUX0 0
#define MUX1 1
#define MUX2 2
#define MUX3 3
#define ADLAR 5
#define REFS0 6
#define REFS1 7
```

… și tot așa pentru restul fișierului header. OK, deci ce e, de fapt, mica pepită de mai jos?

```c
#define PORTB _SFR_IO8(0x05)
```

Majoritatea controllerelor comunică prin *IO mapat în memorie*. Adică pinii externi sunt scriși și citiți ca și cum ar fi locații obișnuite de memorie. Deci, dacă vrei să scrii într-un port, poți pur și simplu să declari o variabilă pointer, să-i dai ca valoare adresa potrivită și apoi să lucrezi cu ea după nevoie. Pentru ATmega 328P, adresa portului IO B este 0x25. Ai putea scrie următoarele dacă ai vrea să pui bitul 5 pe high:

```c
unsigned char *portB;

portB = (unsigned char *)0x25; // cast required to keep compiler quiet
*portB = *portB | 0x20;
```

Ai putea folosi și funcția de setare a biților văzută mai devreme, care e puțin mai clară:

```c
bitSet( *portB, 5 );
```

Problema aici e că trebuie să declari și să folosești variabila pointer, ceea ce e puțin cam stângaci. Mai e și treaba asta, predispusă la erori, cu dereferențierea pointerului în instrucțiunea de atribuire (acel `*` din fața variabilei, pe care programatorii începători tind să-l uite). În plus, trebuie să cauți adresa exactă a portului (și să o schimbi dacă folosești alt procesor). Așa că, pentru a face lucrurile mai generice, punem adresele (sau, mai des, offseturile față de o adresă de bază) în fișierul header specific procesorului.

Fișierul header declară un element, `PORTB`, ca să ne fie mai comod. Este definit ca `_SFR_IO8(0x05)`, dar ce e funcția aceea, `_SFR_IO8`? În sfr_defs.h e definită astfel:

```c
#define _SFR_IO8(io_addr) _MMIO_BYTE((io_addr) + __SFR_OFFSET)
```

iar `__SFR_OFFSET` este definit ca 0x20. Cu alte cuvinte, acest element se află cu 0x05 peste adresa de bază 0x20, adică la adresa 0x25, cum am văzut mai devreme. Dar ce naiba e `_MMIO_BYTE()`? La prima vedere arată puțin ciudat:

```c
#define _MMIO_BYTE(mem_addr) (*(volatile uint8_t *)(mem_addr))
```

E doar un cast cu o dereferențiere de pointer. Spune că acest element este un pointer către un unsigned char, care e dereferențiat (de primul `*`, și nu uita de `typedef`-ul de mai devreme pentru `uint8_t`). Punând toate aceste elemente în fișiere header, am reușit să facem programarea IO generică și, în același timp, să scăpăm de nevoia de a declara variabile pointer și de a dereferenția pointeri[^2].

Prin urmare, dacă vrem să punem bitul 5 pe high, acum putem scrie pur și simplu

```c
PORTB = PORTB | 0x20; 	// or more typically: PORTB |= 0x20;
```

sau

```c
bitSet( PORTB, 5 );  	// note lack of “*” in both lines of code
```

Toată povestea despre locul exact în care se află PORTB în harta memoriei ne este ascunsă și nu vor mai fi erori accidentale pentru că am uitat `*`. Același cod va funcționa cu mai multe procesoare diferite și, colac peste pupăză, e și mai eficient la execuție decât lucrul cu pointeri. Prin urmare, în ce urmează vom folosi în mod normal aceste nume simbolice de registre și porturi, nu adrese fixe. Pur și simplu minunat. E timpul pentru o gustare; ceva cu fructe, poate, ceva care să ne amintească de insulele tropicale…

[^1]: Detalii complete despre bibliotecă și multe alte bunătăți, inclusiv exemple de cod, găsești la [www.arduino.cc](http://www.arduino.cc/). Mai ales pagina Reference se va dovedi utilă.

[^2]: Dacă te întrebi ce e cu `volatile`, amintește-ți că este un modificator care arată că variabila poate fi schimbată de un alt proces (posibil o întrerupere). Asta împiedică optimizările prea agresive ale codului în limbaj de asamblare făcute de compilator.
