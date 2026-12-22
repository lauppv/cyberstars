# Bits & Pieces: Timere/numărătoare {#bits--pieces-timercounters}

## 28.1 Introducere {#281-introduction}

Practic toate microcontrolerele conțin unul sau mai multe blocuri funcționale hardware de tip timer/numărător. Ele pot fi folosite pentru o mulțime de funcții, printre care generarea de întârzieri, numărarea evenimentelor de intrare, generarea de pulsuri simple sau de forme de undă PWM și declanșarea de întreruperi software. În general, aceste blocuri pot fi configurate în mai multe moduri. Adesea sunt configurate ca simple numărătoare crescătoare, care primesc semnalul de ceas al sistemului. În unele cazuri pot rula asincron, de la o sursă externă de ceas.

ATmega 328P conține trei astfel de blocuri: două unități de opt biți, numite TC0 și TC2 (Timer Counter 0 și 2), și o unitate de 16 biți, TC1. O schemă bloc funcțională a unei unități de opt biți apare în Figura 28.1. Unitatea de 16 biți e asemănătoare, dar oferă posibilități extinse.

![Schema bloc a unui timer/numărător de 8 biți: logica de control și selecția ceasului, numărătorul TCNTn comparat cu registrele OCRnA și OCRnB, și generatoarele de forme de undă care comandă pinii OCnA și OCnB](pictures/figure-28-1.png "Figura 28.1, schema bloc funcțională a unui timer/numărător (de opt biți)")

În primul rând, există două registre folosite ca să programezi funcționarea blocului. Ele sunt `TCCRnA` și `TCCRnB` (Timer Counter Control Registers A și B), unde *n* e numărul timer-ului/numărătorului (aici 0, 1 sau 2, deși alte microcontrolere din serie pot avea mai multe). Acești biți sunt de obicei de tipul „setezi și uiți”, adică sunt puși pe 1 sau pe 0 pentru o anumită folosire și nu mai sunt atinși decât dacă unitatea trebuie reprogramată pentru altă folosire. Vom da imediat mai multe detalii despre ele. Mai sunt și două registre folosite cu întreruperile software, `TIFRn` și `TIMSKn` (Timer Interrupt Flag Register și Timer Interrupt MaSK register), care nu apar aici. Le vom studia în secțiunea despre întreruperi software. Celelalte registre importante sunt `TCNTx` (Timer CouNT), împreună cu `OCRnA` și `OCRnB` (Output Compare Registers A și B).

În cel mai simplu mod de funcționare, unitatea incrementează registrul `TCNTn` la fiecare tact al ceasului sistemului. La un moment dat, acest registru va ajunge la valoarea lui maximă și va da overflow, rezultatul fiind zero; practic, registrul se resetează, iar numărătoarea continuă de acolo în sus. Valoarea maximă e 255 pentru o unitate de opt biți (adică 11111111 în binar) și 65535 pentru o unitate de 16 biți. Opțional, unitatea poate fi programată să se uite la valorile din registrele `OCRn` și să le compare cu conținutul curent al lui `TCNTn`, ca să vadă dacă se potrivesc. Atât overflow-ul, cât și potrivirea la comparare (compare match) pot fi folosite ca să declanșeze o acțiune, de ex. o schimbare de nivel a formei de undă sau o întrerupere software. Secțiunea de potrivire la comparare alimentează un generator de pulsuri, care la rândul lui alimentează un pin de ieșire. Această secțiune apare în Figura 28.2.

![Circuitul ieșirii de potrivire la comparare: generatorul de forme de undă și bistabilele OCnx, PORT și DDR, cu un multiplexor care alege între primele două pentru pinul OCnx și cu DDR care pornește buffer-ul din fața lui](pictures/figure-28-2.png "Figura 28.2, circuitul de ieșire pentru potrivirea la comparare a unui timer/numărător")

Caseta marcată „OCnx Pin” e un pin fizic de pe microcontroler. Cum ar fi nepractic să avem pini cu un singur scop pentru fiecare funcție din microcontroler, funcția de formă de undă e mapată pe pinii IO de uz general. Compară această secțiune cu schema bloc GPIO discutată în capitolul 19. Observă mai ales bistabilele (flip-flop) `PORT` și `DDR`. Generatorul de forme de undă alimentează un bistabil, care apoi alimentează un multiplexor, împreună cu bistabilul `PORT`. Acest semnal ajunge apoi la un buffer cu trei stări (tri-state), controlat de `DDR`, care duce la pinul fizic de ieșire. Cum sunt trei timere/numărătoare și fiecare are două registre de comparare, sunt în total șase pini fizici de ieșire disponibili pentru generarea formelor de undă. Atribuirile sunt arătate în Figura 28.3.

| OCnx | PORT.bit | Pin Arduino |
| --- | --- | --- |
| OC0A | D.6 | 6 |
| OC0B | D.5 | 5 |
| OC1A | B.1 | 9 |
| OC1B | B.2 | 10 |
| OC2A | B.3 | 11 |
| OC2B | D.3 | 3 |

*Figura 28.3, atribuirea pinilor pentru formele de undă*

Discuția care urmează se va concentra pe timer-ul/numărătorul numărul doi. Asta pentru că unitățile zero și unu sunt deja folosite de apeluri de sistem Arduino obișnuite, cum e `delay()`. Reprogramarea acestor timere/numărătoare ar putea schimba funcționarea acelor funcții și proceduri. Din acest punct de vedere, cu timer-ul/numărătorul numărul doi e ceva mai sigur să experimentezi, dar ține minte că toate cele trei unități sunt folosite ca să acopere cei șase pini de ieșire de pe Uno care pot face PWM (adică prin `analogWrite()`).

Cele două registre de control (`TCCRnA/B`) indică modul de funcționare. Registrele pentru unitatea numărul doi apar în Figurile 28.4 și 28.5. Registrele de control pentru celelalte unități timer/numărător sunt asemănătoare, iar detaliile se găsesc în Anexă.

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Funcție | COM2A1 | COM2A0 | COM2B1 | COM2B0 | - | - | WGM21 | WGM20 |

*Figura 28.4, registrul TCCR2A (Atmel 2014)*

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Funcție | FOC2A | FOC2B | - | - | WGM22 | CS22 | CS21 | CS20 |

*Figura 28.5, registrul TCCR2B (Atmel 2014)*

Primele lucruri care ne interesează sunt biții `CS`. Aceștia sunt biții de prescalare a ceasului (Clock preScale) și permit perioade mai lungi ale timer-ului, împărțind ceasul sistemului înainte ca el să ajungă la numărător. De exemplu, dacă controllerul rulează la 16 MHz, fiecare tact de ceas reprezintă 1/16 MHz, adică 62,5 nanosecunde. Numărarea de la 0 la 255 ar da o întârziere maximă de numai 62,5 nanosecunde ori 256, adică 16 microsecunde. Dacă prescaler-ul (divizorul de frecvență) e setat la opt, fiecare tact se lungește de opt ori, ceea ce dă o întârziere maximă de 128 de microsecunde în acest exemplu. Setările de prescaler pentru TC2 apar în Figura 28.6.

| CS22 | CS21 | CS20 | Împarte la |
| --- | --- | --- | --- |
| 0 | 0 | 0 | TC oprit |
| 0 | 0 | 1 | 1 (fără prescalare) |
| 0 | 1 | 0 | 8 |
| 0 | 1 | 1 | 32 |
| 1 | 0 | 0 | 64 |
| 1 | 0 | 1 | 128 |
| 1 | 1 | 0 | 256 |
| 1 | 1 | 1 | 1024 |

*Figura 28.6, setările de prescaler pentru TC2*

Trecând la biții modului de generare a formei de undă (Waveform Generation Mode, `WGM`), există modul normal, un mod cu comparare (`CTC`, adică Clear Timer on Compare, ștergerea timer-ului la comparare) și două forme de modulare în lățime a pulsurilor. Aici vom studia modurile Normal și Fast PWM, iar modul CTC în capitolul despre întreruperi. Observă că biții `WGM` sunt împărțiți între ambele registre de control, nu stau într-un singur registru. Biții `WGM` sunt detaliați în Figura 28.7.

| WGM22 | WGM21 | WGM20 | Mod |
| --- | --- | --- | --- |
| 0 | 0 | 0 | Normal |
| 0 | 0 | 1 | Phase Correct PWM, Top=0xff |
| 0 | 1 | 0 | CTC |
| 0 | 1 | 1 | Fast PWM, Top=0xff |
| 1 | 0 | 0 | Rezervat |
| 1 | 0 | 1 | Phase Correct PWM, Top=OCRA |
| 1 | 1 | 0 | Rezervat |
| 1 | 1 | 1 | Fast PWM, Top=OCRA |

*Figura 28.7, biții modului de generare a formei de undă pentru TC2*

În sfârșit, să ne uităm la biții Compare Output Mode (`COM`, modul ieșirii la comparare), care se găsesc în `TCCR2A`. Sunt doi biți pentru `OC2A` și doi pentru `OC2B` și, deși setările sunt asemănătoare, nu sunt identice (pentru detalii, vezi documentația Atmel). Setările pentru `OC2A` se găsesc în Figurile de la 28.8 la 28.10, pentru trei moduri de generare a formei de undă, și descriu cum răspunde semnalul de la pinul de ieșire. Observă că, în toate aceste trei moduri, dacă ambii biți `COM` sunt pe 0, pinul de ieșire, `OC2A`, e deconectat de la timer/numărător și funcționează ca un IO obișnuit. Cu alte setări ale biților `COM`, `OC2A` e controlat de generatorul de forme de undă. E important de reținut că bitul `DDR` asociat trebuie totuși setat pe modul de ieșire, ca forma de undă să ajungă la pinul de ieșire. Uită-te la schema bloc din Figura 28.2 ca să verifici.

| COM2A1 | COM2A0 | Descriere |
| --- | --- | --- |
| 0 | 0 | Normal, OC2A deconectat |
| 0 | 1 | Comută OC2A la potrivirea la comparare |
| 1 | 0 | Pune OC2A pe 0 la potrivirea la comparare |
| 1 | 1 | Pune OC2A pe 1 la potrivirea la comparare |

*Figura 28.8, fără PWM, Compare Output Mode pentru TC2*

| COM2A1 | COM2A0 | Descriere |
| --- | --- | --- |
| 0 | 0 | Normal, OC2A deconectat |
| 0 | 1 | WGM22=0: Normal, OC2A deconectat<br>WGM22=1: Comută OC2A la potrivirea la comparare<br>(Funcționare rezervată pentru OC2B) |
| 1 | 0 | Pune OC2A pe 0 la potrivirea la comparare, pune OC2A pe 1 la 0x00<br>(modul neinversor) |
| 1 | 1 | Pune OC2A pe 1 la potrivirea la comparare, pune OC2A pe 0 la 0x00<br>(modul inversor) |

*Figura 28.9, Fast PWM, Compare Output Mode pentru TC2*

| COM2A1 | COM2A0 | Descriere |
| --- | --- | --- |
| 0 | 0 | Normal, OC2A deconectat |
| 0 | 1 | WGM22=0: Normal, OC2A deconectat<br>WGM22=1: Comută OC2A la potrivirea la comparare<br>(Funcționare rezervată pentru OC2B) |
| 1 | 0 | Pune OC2A pe 0 la potrivirea la comparare când numără crescător, pe 1 când numără descrescător |
| 1 | 1 | Pune OC2A pe 1 la potrivirea la comparare când numără crescător, pe 1 când numără descrescător |

*Figura 28.10, Phase Correct PWM, Compare Output Mode pentru TC2*

## 28.2 Modul normal {#282-normal-mode}

Modul normal (`WGM22:0` sunt pe 0) e cel mai simplu mod de funcționare. TC-ul pur și simplu numără crescător până dă overflow și revine la zero. La overflow, flag-ul `TOV2` (Timer OVerflow) e pus pe 1 în registrul de flag-uri `TIFR2`. Mai exact, acest bit va fi pus pe 1 în același ciclu de ceas în care registrul `TCNT2` al timer-ului/numărătorului devine zero. Nu există restricții de acces la `TCNT2`. Codul tău poate suprascrie oricând conținutul acestui registru, ca să modifice felul în care numără.

Urmează un scurt exemplu de cod. Programul folosește TC2 ca să creeze o întârziere asemănătoare cu funcția `delay()`. Această întârziere e apoi folosită ca să facă să clipească un LED conectat la `PORTB.0`.

```c
/* Simple LED blinker using TC2 to create a time delay
   Active high LED connected to PORTB.0 */

#define LEDMASK 0x01
#define COUNTOFFSET 15

void setup()
{
  DDRB |= LEDMASK;

  TCCR2A=0;    // normal mode
  TCCR2B=0x07; // 1024x prescale
}

void mydelay(int x)
{
  while(x)
  {
    TCNT2=COUNTOFFSET;  //count up from here to 255 then overflow
    TIFR2=1<<TOV2;      // clear flag, bit is set on overflow
    while( !(TIFR2&(1<<TOV2)) ); // wait for overflow bit
    x--;
  }
}

void loop()
{
  PORTB |= LEDMASK;
  mydelay(120);
  PORTB &= ~LEDMASK;
  mydelay(30);
}
```

Funcția `setup()` stabilește ca ieșire direcția pinului care comandă LED-ul, pune TC2 în modul normal și setează prescaler-ul ceasului la 1024. Asta înseamnă că numărarea se va face cu o rată puțin mai mică de 16 kHz, dat fiind ceasul de 16 MHz de pe Uno. Funcția `mydelay()` inițializează registrul principal al numărătorului cu o valoare stabilită dinainte (`COUNTOFFSET`). El va număra de acolo până la 255, după care va da overflow și va pune pe 1 flag-ul `TOV2`. Înainte de a continua, ne asigurăm că acest bit e pe 0, cu comanda `TIFR2=1<<TOV2;`, care pare scrisă pe dos. La prima vedere, comanda ar trebui să pună pe 1 bitul flag-ului, dar ea chiar îl pune pe 0 (după cum confirmă documentația Atmel). În acest punct facem o așteptare activă pe acest bit, până când e pus pe 1. În acest exemplu, va fi nevoie de 241 de numărări până la overflow, adică aproximativ 15 milisecunde. Procesul se repetă apoi de `x` ori, ca să obținem o întârziere mai lungă și variabilă. Observă că valorile mai mari ale lui `COUNTOFFSET` vor da timpi de clipire mai scurți.

## 28.3 Modul Fast PWM {#283-fast-pwm-mode}

Acesta e modul „rapid” (fast) de modulare în lățime a pulsurilor, care poate comanda direct un pin de ieșire. Fast PWM e mai rapid decât Phase Correct PWM pentru că numără cu o singură pantă (adică doar crescător). Phase Correct PWM folosește o tehnică de numărare cu două pante, întâi crescător, apoi descrescător. Nu vom studia Phase Correct PWM aici.

Ca să folosești modul Fast PWM pentru a comanda un pin de ieșire, amintește-ți mai întâi să pui bitul `DDR` corespunzător pe modul de ieșire (vezi Figura 28.3). După aceea, biții `WGM` și `COM` trebuie setați conform Figurilor 28.7 și 28.9, la fel ca biții CS pentru prescaler-ul dorit, din Figura 28.6. La final trebuie setată o valoare pentru registrele de comparare a ieșirii (`OCR2A` și `OCR2B`). Valoarea registrelor `OCR2x` va stabili factorii de umplere ai formei de undă rezultate. În esență, `TCNT2` va număra crescător în mod normal, va da overflow și o va lua de la capăt ca de obicei. Când conținutul lui `TCNT2` se potrivește cu cel al unui registru de comparare a ieșirii asociat, pinul de ieșire corespunzător va trece în starea potrivită. Factorul de umplere e definit de domeniul total de numărare (256) și de valoarea registrului de comparare plus unu. Mai jos e un exemplu.

```c
/* Waveform at external pins OC2A and OC2B (PORTB.3/PORTD.3)
   Fast PWM mode, non-inverting */

void setup()
{
  // enable output drivers for OC2A/B!
  DDRB |= 0x08;
  DDRD |= 0x08;

  // the following is done in two steps for clarity
  TCCR2A = (1<<WGM21) | (1<<WGM20);     // specify fast PWM
  TCCR2A|= ((1<<COM2A1) | (1<<COM2B1)); // add in non-inverting output

  TCCR2B = (1<<CS22);                   // prescale by 64x

  OCR2A = 128; // set duty cycles (0 through 255)
  OCR2B = 100;
}

void loop()
{
   // nothing to do here!
}
```

O noutate interesantă aici e că în funcția principală `loop()` nu e nimic! Odată configurat, timer-ul/numărătorul rulează fără să mai aibă nevoie de atenție, cu adevărat „setezi și uiți”. În acest caz, frecvența de ieșire va fi ceasul principal de 16 MHz împărțit la prescaler-ul de 64x și apoi împărțit la numărul total de 256. Asta dă aproximativ 977 Hz. Factorul de umplere pentru ieșirea A este (128+1)/256, adică în jur de 50,4%. Pentru ieșirea B, rezultatul este (100+1)/256, adică aproximativ 39,5%.

Codul de mai sus a fost încărcat pe un Arduino Uno, iar la cei doi pini de ieșire a fost legat un osciloscop. Formele de undă rezultate apar în Figura 28.11. Observă cât de precise sunt calculele de timp în comparație cu valorile măsurate de osciloscop.

Merită observat că valorile registrelor de comparare a ieșirii ar putea fi schimbate din program, de exemplu cu un potențiometru conectat la un pin de intrare analogică. Asta ar recrea, practic, o altă formă a funcției `analogWrite()`.

![Ecran de osciloscop cu două semnale dreptunghiulare de aproximativ 977 Hz, cel roșu cu un factor de umplere de 50%, iar cel albastru de 39%](pictures/figure-28-11.png "Figura 28.11, formele de undă de ieșire Fast PWM")
