# Bits & Pieces: Întreruperi {#bits--pieces-interrupts}

## 29.1 Introducere {#291-introduction}

La întreruperi te poți gândi ca la niște mici fragmente de cod cu o prioritate atât de mare, încât fluxul programului principal e oprit pentru moment ca să poată rula codul întreruperii. Odată ce codul întreruperii (numit *rutină de tratare a întreruperii*, sau ISR, de la interrupt service routine) s-a terminat, codul principal continuă de unde a rămas. Când lucrezi cu întreruperi, ține mereu minte că ele pot apărea oricând, chiar și în mijlocul unei linii de cod C (asta pentru că o singură linie de C poate genera mai multe linii de cod mașină nativ, iar întreruperea poate apărea între instrucțiunile de cod mașină).

Întreruperile vin de obicei din două surse: un eveniment declanșat din exterior, cum ar fi schimbarea stării unui pin fizic, sau un eveniment declanșat din interior. De exemplu, un întrerupător extern ar putea fi folosit ca să forțeze programul să se reseteze și să o ia de la început. Pe de altă parte, evenimentele de overflow și de potrivire la comparare ale timerelor/numărătoarelor interne sunt adesea folosite ca să creeze întreruperi interne, care pot controla momentul în care au loc alte evenimente.

Când apare o întrerupere, se salvează starea curentă și locul în care a ajuns codul care se execută. Microcontrolerul sare apoi la adresa de început a ISR-ului. Se execută codul ISR-ului și, la terminare, fluxul programului revine la locul unde a rămas în secvența principală. Cum fluxul programului principal e oprit temporar, ISR-urile sunt gândite să fie scurte și să se execute repede, ca să afecteze cât mai puțin temporizarea codului principal. Cum majoritatea microcontrolerelor au numeroase surse de întreruperi, acestea au de obicei priorități, unele fiind mai importante decât altele. Asta înseamnă că o întrerupere poate întrerupe altă întrerupere (adică întreruperi imbricate, cu priorități diferite). Așa, ceva de felul unui senzor pentru alarma de incendiu ar putea avea prioritate față de o intrare mai banală, cum e un control de volum.

E foarte posibil ca o aplicație complicată să aibă peste o duzină de surse posibile de întreruperi. Fiecare va avea propriul ISR. Locurile de început ale ISR-urilor se găsesc într-o *tabelă de vectori*. O tabelă de vectori e, în esență, un array de pointeri. În acest caz, pointerii indică adresa de început a unui cod, nu adresele unor variabile. Unii programatori folosesc cuvântul „vector” ca verb, ca în „fluxul codului *vectorizează* (vectors off) către ISR”.

Ca programarea să fie mai simplă, numele ISR-urilor sunt stabilite dinainte. Ca programator, nu trebuie decât să completezi codul ISR-ului. Asta ar putea fi ceva la fel de simplu ca setarea unei variabile globale. Când programul e compilat, numele stabilit dinainte e recunoscut în codul tău și apoi e expandat automat în tabela de vectori pentru tine. În general, ISR-urile nu primesc argumente și nici nu trebuie să creezi prototipuri de funcții pentru ele. O listă cu numele ISR-urilor pentru seria ATmega 328P apare în Figura 29.1. Lista e luată direct din fișierul cu profilul hardware, `include/avr/iom328p.h`. Observă că fiecare nume de ISR se termină în `_vect`, iar prima parte a numelui indică hardware-ul cu care e asociat. O privire rapidă pe listă ar trebui să scoată la iveală câteva elemente hardware despre care am vorbit mai devreme, cum ar fi cele trei timere/numărătoare și convertorul analog-digital.

În sfârșit, înainte ca aceste întreruperi să poată fi folosite, întreruperea dorită trebuie activată, punând pe 1 bitul potrivit din registrul asociat (`EIMSK`, External Interrupt MaSK; `TIMSKx`, Timer Interrupt MaSKx; etc., vezi Anexa și exemplele care urmează pentru detalii). Desigur, trebuie pusă pe 1 și activarea globală a întreruperilor (ceea ce se poate face cu apelul `sei()`), deși în sistemul Arduino lucrul acesta e deja făcut.

```c
/* Interrupt Vector 0 is the reset vector. */
#define INT0_vect         _VECTOR(1)   /* External Interrupt Request 0 */
#define INT1_vect         _VECTOR(2)   /* External Interrupt Request 1 */
#define PCINT0_vect       _VECTOR(3)   /* Pin Change Interrupt Request 0 */
#define PCINT1_vect       _VECTOR(4)   /* Pin Change Interrupt Request 1 */
#define PCINT2_vect       _VECTOR(5)   /* Pin Change Interrupt Request 2 */
#define WDT_vect          _VECTOR(6)   /* Watchdog Time-out Interrupt */
#define TIMER2_COMPA_vect _VECTOR(7)   /* Timer/Counter2 Compare Match A */
#define TIMER2_COMPB_vect _VECTOR(8)   /* Timer/Counter2 Compare Match B */
#define TIMER2_OVF_vect   _VECTOR(9)   /* Timer/Counter2 Overflow */
#define TIMER1_CAPT_vect  _VECTOR(10)  /* Timer/Counter1 Capture Event */
#define TIMER1_COMPA_vect _VECTOR(11)  /* Timer/Counter1 Compare Match A */
#define TIMER1_COMPB_vect _VECTOR(12)  /* Timer/Counter1 Compare Match B */
#define TIMER1_OVF_vect   _VECTOR(13)  /* Timer/Counter1 Overflow */
#define TIMER0_COMPA_vect _VECTOR(14)  /* Timer/Counter0 Compare Match A */
#define TIMER0_COMPB_vect _VECTOR(15)  /* Timer/Counter0 Compare Match B */
#define TIMER0_OVF_vect   _VECTOR(16)  /* Timer/Counter0 Overflow */
#define SPI_STC_vect      _VECTOR(17)  /* SPI Serial Transfer Complete */
#define USART_RX_vect     _VECTOR(18)  /* USART, Rx Complete */
#define USART_UDRE_vect   _VECTOR(19)  /* USART, Data Register Empty */
#define USART_TX_vect     _VECTOR(20)  /* USART, Tx Complete */
#define ADC_vect          _VECTOR(21)  /* ADC Conversion Complete */
#define EE_READY_vect     _VECTOR(22)  /* EEPROM Ready */
#define ANALOG_COMP_vect  _VECTOR(23)  /* Analog Comparator */
#define TWI_vect          _VECTOR(24)  /* Two-wire Serial Interface */
#define SPM_READY_vect    _VECTOR(25)  /* Store Program Memory Read */
```

*Figura 29.1, numele din tabela vectorilor ISR*

## 29.2 Întreruperi externe {#292-external-interrupts}

Să luăm mai întâi o întrerupere externă. În acest caz, schimbarea de stare văzută la un pin extern provoacă o întrerupere. Vom folosi cererea de întrerupere externă 0 (External Interrupt Request 0), cunoscută și ca vectorul `INT0`. Această întrerupere urmărește schimbările de stare la `PORTD.2`, pinul 2 de pe Uno. Exemplul nostru va fi destul de simplu: legăm la pinul 2 un întrerupător pasiv, folosind rezistorul intern de pull-up. Când întrerupătorul e acționat, el va comuta un LED conectat la pinul 8 de pe Uno (`PORTB.0`). Urmează codul:

```c
/* External Interrupt Example, INT0
   External interrupt pin lights an LED

   Active high LED attached to PORTB.0
   Switch on Uno pin 2, falling edge triggers external pin interrupt 0,
   ISR toggles LED at PORTB.0
*/

#define LEDMASK 0x01

void setup()
{
  DDRB |= LEDMASK;



  // set Uno pin 2 for input with pull-up
  DDRD &= ~(0x04);
  PORTD |= 0x04;

  EIMSK |= (1<<INT0); // enable external interrupt INT0 (Uno pin 2)
  EICRA |= (1<<ISC01); // trigger INT0 on falling edge
}

ISR(INT0_vect)
{
   PORTB ^= LEDMASK; // toggle LED
}

void loop()
{
}
```

După ce configurează pinii IO, codul pune pe 1 bitul `INT0` din registrul `EIMSK`, ca să activeze întreruperea. Registrul de control al întreruperilor externe (External Interrupt Control Register, `EICRA`) e programat să declanșeze la un front descrescător (care merge spre negativ). Când întrerupătorul e acționat, frontul descrescător declanșează rularea ISR-ului. ISR-ul pur și simplu comută bitul de care e legat LED-ul. Observă că în codul principal nu se setează niciun port și nu se verifică niciun pin. De fapt, `loop()` e goală și nu face nimic.

Printre altele, o întrerupere externă ca aceasta e foarte utilă pentru lucruri de mare importanță, cum ar fi un buton de panică.

## 29.3 Întreruperi interne: LED-ul care clipește {#293-internal-interrupts-blinking-led}

În această secțiune vom studia o serie de exemple care folosesc întreruperi declanșate de timerele/numărătoarele interne. Tehnica folosește fie evenimentul de overflow, fie pe cel de potrivire la comparare. Se folosește de obicei când vrei ca evenimentele să aibă loc la momente previzibile, dar fără penalizarea și limitările unei abordări simple, de tip `delay()`. Adică declanșatoarele acestor evenimente nu vor avea nevoie de atenția ta în bucla programului principal, ci vor fi în general de tipul „setezi și uiți”. Există câte un registru de mascare a întreruperilor (Timer Interrupt MaSK) pentru fiecare numărător (`TIMSK0`, `TIMSK1` și `TIMSK2`). Bitul sau biții potriviți trebuie puși pe 1 ca să activezi întreruperea dorită.

Primul exemplu arată o metodă simplă de a face un LED să clipească „fără mâini”. Factorul de umplere al clipirii va fi mereu de 50%, deși poate fi modificat. Exemplul arată și cum să generezi intervale lungi de timp cu un timer/numărător de opt biți, cu ajutorul unei variabile globale. Exemplul e mai jos.

```c
/* Timer/Counter Interrupt Example
   Shows how to blink an LED "hands off" using overflow
   Also shows how to get a large timing value from an 8 bit counter
   normal count mode
*/
volatile int g_time = 0;

#define LEDMASK 0x01

#define ISR_COUNT 50

void setup()
{
  DDRB |= LEDMASK;

  TCCR2A = 0;    //  normal mode, OC2x pin disconnected
  TCCR2B = 0x07; // 1024x prescale

  TIMSK2 = (1<<TOIE2);  // enable overflow interrupt
}

ISR(TIMER2_OVF_vect)
{
  if(!g_time)
    PORTB ^= LEDMASK;

  g_time++;
  if( g_time >= ISR_COUNT )
    g_time = 0;
}

void loop()
{
}
```

Timer-ul/numărătorul 2 e folosit aici în modul normal, adică va număra de la 0 la 255, apoi va da overflow și va repeta. Prescaler-ul e setat la 1024x și produce tacte la aproximativ 16 kHz. Apoi se activează întreruperea de overflow pentru acest numărător. Asta declanșează `TIMER2_OVF_vect`.

O numărare completă de la 0 la 255 va crea un overflow cu o rată de puțin peste 60 Hz. Asta înseamnă că LED-ul va avea un ciclu aprins/stins cu o rată de aproximativ 30 pe secundă, ceea ce e puțin prea rapid pentru ochiul liber. De aceea nu putem pur și simplu să comutăm LED-ul, pentru că va părea mereu aprins. În schimb, folosim o variabilă globală, `g_time`, care va ține evidența numărului de întreruperi apărute. Odată ce atinge maximul stabilit de noi, `ISR_COUNT`, ea va fi resetată, iar LED-ul comutat. Avem acum un LED care clipește complet „fără mâini” din punctul de vedere al fluxului codului principal. Observă din nou că `loop()` e goală. Așa va fi și în exemplele rămase.

## 29.4 Întreruperi interne: PWM făcut de mână {#294-internal-interrupts-hand-wrought-pwm}

Următorul nostru exemplu arată cum poate fi folosit overflow-ul unui timer/numărător ca să creezi un semnal PWM la un pin oarecare (adică nu doar la pinii OCnx). Pentru acest exemplu vom renunța la LED-ul indicator și ne vom uita pur și simplu la semnal cu un osciloscop. Frecvența de ieșire e de puțin peste 60 Hz, iar factorul de umplere e setat cu un `#define`, deși ar putea fi setat la fel de ușor cu o variabilă. Factorul de umplere este `(OVF_COUNT_START+1)/256`. Astfel, o valoare de 128 dă aproximativ 50%, iar o valoare de 50 dă aproape 20%. Pinul de ieșire e pinul 8 de pe Uno, adică PORTB.0. Urmează codul:

```c
/* Timer/Counter Interrupt Example
   Shows how to create hand wrought PWM at an arbitrary pin
*/

#define ARBPINMASK 0x01
#define OVF_COUNT_START 128

void setup()
{
  DDRB |= ARBPINMASK;

  TCCR2A = 0;    // normal mode, OC2x pin disconnected
  TCCR2B = 0x07; // 1024x prescale

  TIMSK2 = (1<<TOIE2);     // enable overflow interrupt
  TCNT2 = OVF_COUNT_START; // init counter, count up from here
}

ISR(TIMER2_OVF_vect)
{
  if( PORTB &= ARBPINMASK )
    TCNT2 = OVF_COUNT_START;
  else
    TCNT2 = 255-OVF_COUNT_START;

  PORTB ^= ARBPINMASK;
}

void loop()
{
}
```

Codul seamănă foarte mult cu cel din exemplul anterior, la care se adaugă modificarea registrului de numărare `TCNT2`. Fiecare întrerupere face pinul să comute, însă, spre deosebire de exemplul anterior, registrul de numărare e setat la o nouă valoare de pornire, care scurtează timpul de numărare (adică timpul până la overflow). În plus, valoarea la care e resetat depinde de nivelul curent al ieșirii, high sau low.

## 29.5 Întreruperi interne: modul CTC {#295-internal-interrupts-ctc-mode}

Și acest exemplu comută un pin de ieșire oarecare, deși, la nevoie, ar putea merge în paralel și pinul `OCnx`. În loc de PWM, acest exemplu variază frecvența unui semnal dreptunghiular cu ajutorul modului Clear Timer on Compare (`CTC`). Acest mod pur și simplu numără crescător până la valoarea păstrată în registrul de comparare a ieșirii (`OCR2A`), apoi se resetează la zero.

```c
/* Timer/Counter Interrupt Example
   Uses CTC mode (Clear Timer on Compare)
*/

#define ARBPINMASK 0x01
#define COMPARE_MATCH 128

void setup()
{
  DDRB |= ARBPINMASK;

  // enable output driver for OC2A for piggyback!
  DDRB |= 0x08;

  TCCR2A = (1<<COM2A0);  // non PWM, OC2A pin toggle on compare match
  TCCR2A |= (1<<WGM21);  // add CTC mode, Top=OCR2A

  TCCR2B = 0x07;        // 1024x prescale

  OCR2A = COMPARE_MATCH;

  TIMSK2 = (1<<OCIE2A); // enable compare match interrupt
}

ISR(TIMER2_COMPA_vect)
{
  PORTB ^= ARBPINMASK;
}

void loop()
{
}
```

Observă că trebuie pus pe 1 un bit nou în registrul de mascare a întreruperilor timer-ului/numărătorului, și anume `OCIE2A` (Output Compare Interrupt Enable pentru unitatea 2A). Registrul de comparare a ieșirii (`OCR2A`) e setat cu o valoare fixă, dar, din nou, ea ar putea fi dată de o variabilă. O valoare `COMPARE_MATCH` de 128 dă un semnal dreptunghiular cu o frecvență de puțin peste 60 Hz. Înjumătățirea valorii, la 64, va dubla aproximativ frecvența, la circa 120 Hz.
