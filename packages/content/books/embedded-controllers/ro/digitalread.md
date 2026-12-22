# Bits & Pieces: digitalRead() {#bits--pieces-digitalread}

## 24.1 Introducere {#241-introduction}

Discuția care urmează se ocupă strict de citirea nivelurilor logice cu două stări, high/low. Pentru semnale analogice, care variază continuu, vezi capitolul Bits & Pieces despre `analogRead()`. Cu funcția `pinMode()`, sau accesând direct biții potriviți din registrul de direcție a datelor (`DDRx`), conexiunile IO de uz general pot fi configurate să citească starea unor întrerupătoare externe sau niveluri logice. La Arduino Uno, 5 volți înseamnă un high logic, iar 0 volți înseamnă un low logic. O posibilitate în plus a lui ATmega 328P de pe Uno este includerea unui rezistor intern de pull-up, opțional, la pinul de intrare. El permite conectarea unui simplu întrerupător pasiv care face scurt la masă (adică pinul de intrare plutește în high când întrerupătorul e deschis și trece în low când întrerupătorul e acționat).

Pentru citirea pinilor de intrare unul câte unul, sistemul Arduino oferă funcția `digitalRead()`. Mai mulți pini pot fi citiți simultan accesând direct registrul potrivit, lucru la care ne vom uita după aceea. Mai jos e o copie a documentației online pentru funcția `digitalRead()`:

> **digitalRead()**[^1]
>
> **Description**
>
> Reads the value from a specified digital pin, either [HIGH](http://arduino.cc/en/Reference/Constants) or [LOW](http://arduino.cc/en/Reference/Constants).
>
> **Syntax**
>
> digitalRead( pin )
>
> **Parameters**
>
> pin: the number of the digital pin you want to read (*int*)
>
> **Returns**
>
> [HIGH](http://arduino.cc/en/Reference/Constants) or [LOW](http://arduino.cc/en/Reference/Constants)
>
> **Example**
>
> ```c
> int ledPin = 13; // LED connected to digital pin 13
> int inPin = 7;   // pushbutton connected to digital pin 7
> int val = 0;     // variable to store the read value
>
> void setup()
> {
>   pinMode(ledPin, OUTPUT);    // sets the digital pin 13 as output
>   pinMode(inPin, INPUT);      // sets the digital pin 7 as input
> }
> void loop()
> {
>   val = digitalRead(inPin);   // read the input pin
>   digitalWrite(ledPin, val);  // sets the LED to the button's value
> }
> ```
>
> Sets pin 13 to the same value as the pin 7, which is an input.
>
> **Note**
>
> If the pin isn't connected to anything, digitalRead() can return either HIGH or LOW (and this can change randomly).
>
> The analog input pins can be used as digital pins, referred to as A0, A1, etc.
>
> **See also**
>
> - [pinMode](http://arduino.cc/en/Reference/PinMode)()
> - [digitalWrite](http://arduino.cc/en/Reference/DigitalWrite)()
> - [Tutorial: Digital Pins](http://arduino.cc/en/Tutorial/DigitalPins)

*Figura 24.1, documentația digitalRead*

Urmează o versiune puțin curățată a codului sursă (se găsește în fișierul wiring_digital.c):

```c
int digitalRead( uint8_t pin )
{
	uint8_t timer, bit, port;

	timer = digitalPinToTimer( pin );
	bit =   digitalPinToBitMask( pin );
	port =  digitalPinToPort( pin );

	if (port == NOT_A_PIN)			return LOW;

	if (timer != NOT_ON_TIMER)		turnOffPWM(timer);

	if (*portInputRegister(port) & bit) return HIGH;

	return LOW;
}

static void turnOffPWM( uint8_t timer )
{
	switch ( timer )
	{
		case TIMER0A:   cbi( TCCR0A, COM0A1 );    break;
		case TIMER0B:   cbi( TCCR0A, COM0B1 );    break;

		// and so forth for all available timers, not shown
	}
}
```

*Figura 24.2, codul digitalRead*

Primele trei linii transformă numărul pinului Arduino în portul, numărul bitului și timer-ul corespunzătoare de pe ATmega 328P. Dacă portul nu e valid, funcția se termină.

```c
	timer = digitalPinToTimer( pin );
	bit =   digitalPinToBitMask( pin );
	port =  digitalPinToPort( pin );

	if (port == NOT_A_PIN)			return LOW;
```

Timer-ul e important pentru că sistemul Arduino configurează dinainte cele trei timere de pe Uno pentru funcția `analogWrite()`, printr-o schemă de modulare în lățime a pulsurilor. Asta afectează șase dintre pinii posibili. Ca citirea digitală să funcționeze corect, aceste timere trebuie oprite. Am văzut aceeași bucată de cod și în funcția `digitalWrite()`.

```c
	if (timer != NOT_ON_TIMER)		turnOffPWM(timer);
```

În acest punct se citește conținutul registrului de intrare (numele direct al registrului de intrare este `PINx`), apoi se face un ȘI pe biți între el și bitul cerut. Asta îi elimină pe toți ceilalți biți, așa că putem returna un simplu high sau low.

```c
	if (*portInputRegister(port) & bit) return HIGH;

	return LOW;
```

Funcția folosită ca să oprească timerele pentru modularea în lățime a pulsurilor e doar cu puțin mai mult decât o instrucțiune `switch/case`. Dacă pinul Arduino indicat e legat intern la un timer, acel timer e găsit în instrucțiunea switch și se execută un apel `cbi()` pe registrul de control potrivit al timer-ului/numărătorului. Funcția `cbi()` se traduce într-o singură instrucțiune în limbaj de asamblare, care pune pe 0 bitul indicat din registrul de control și astfel oprește acel timer.

```c
static void turnOffPWM( uint8_t timer )
{
	switch (timer)
	{
		case TIMER0A:	cbi(TCCR0A, COM0A1);    break;
		case TIMER0B:	cbi(TCCR0A, COM0B1);    break;
		case TIMER1A:	cbi(TCCR1A, COM1A1);    break;
		case TIMER1B:	cbi(TCCR1A, COM1B1);    break;
		case TIMER2A:	cbi(TCCR2A, COM2A1);    break;
		case TIMER2B:	cbi(TCCR2A, COM2B1);    break;
	}
}
```

În unele aplicații trebuie citiți mai mulți biți deodată, de exemplu când citim date paralele. Asta se poate face accesând direct registrul `PINx` potrivit. `PINx` e cam ca un frate geamăn, dar nu identic, al registrului `PORTx`. În timp ce `PORTx` e folosit ca să scrii date digitale către o conexiune externă, `PINx` e locul de unde citești date digitale de la o conexiune externă. Așa cum există patru registre pentru porturile de ieșire, de la A la D, există și patru registre pentru pinii de intrare, de la A la D. Nu toate microcontrolerele sunt configurate așa. Unele folosesc același registru și pentru citire, și pentru scriere (funcția fiind controlată de registrul de direcție a datelor asociat).

Iată cum accesezi direct un singur bit de pe un pin care nu e legat la un timer. Întâi, pune pe 0 bitul dorit din registrul de direcție a datelor, ca să activezi modul de intrare. Apoi, dacă vrei, pune pe 1 același bit din registrul portului asociat, ca să activezi rezistorul opțional de pull-up. Dacă nu vrei pull-up, lasă bitul acela pe 0. La final, citește bitul dorit din registrul pinilor și fă un ȘI pe biți între el și masca de biți, ca să-i elimini pe ceilalți biți. De exemplu, ca să citești bitul 4 (0x10, sau 00010000 în binar) de pe portul B:

```c
DDRB &= (~0x10);		// activate input mode
PORTB |= 0x10;		// enable pull-up or use the bitSet macro
				// bitSet( PORTB, 4 );
value = PINB & 0x10;	// retrieve data
```

E nevoie doar de puțină muncă ca să modifici asta pentru mai mulți biți. Ca să citești și bitul 0, și bitul 4, dar fără rezistoarele de pull-up (tiparul de biți 00010001, sau 0x11):

```c
DDRB &= (~0x11);		// activate input mode
PORTB &= (~0x11);		// disable pull-up
value = PINB & 0x11;	// retrieve data bits
```

sau, dacă vrei biții separat:

```c
value0 = PINB & 0x01;	// retrieve data bit 0
value4 = PINB & 0x10;	// retrieve data bit 4
```

## 24.2 Un exemplu practic: întrerupătorul round-robin {#242-a-practical-example-round-robin-switch}

Să vedem cum am putea implementa un întrerupător *round-robin*. Un întrerupător round-robin funcționează în cerc: trece printr-o serie de setări și se întoarce la început odată ce seria s-a încheiat. Pentru exemplul nostru, vom lua un singur buton cu contact momentan, care trece pe rând prin vitezele unui ventilator: oprit, mică, medie și mare. Sistemul va porni în starea oprit, iar fiecare apăsare succesivă a butonului va avansa starea de la mică până la mare. Odată ajunși la mare, încă o apăsare va readuce starea la oprit, iar procesul continuă la fel. Fiecare viteză va fi indicată prin propriul LED și un singur LED va fi aprins la un moment dat. Ca să păstrăm codul curat, ne vom uita doar la partea de cod cu butonul și LED-urile și nu ne vom ocupa de felul în care am putea controla viteza unui ventilator. În plus, vom presupune că butonul are inclus un circuit hardware de debounce potrivit (de ex., un Schmitt 74HC14 cu o rețea RC) și că apăsarea butonului va produce un high logic la pinul nostru de intrare de pe Arduino. De asemenea, presupunem că driverele LED-urilor sunt active pe high (adică un high pe un pin de ieșire al plăcii Arduino va aprinde un LED).

Primul lucru de ținut minte e că un microcontroler obișnuit poate verifica starea unui pin de intrare într-o fracțiune de microsecundă. Prin urmare, nu putem pur și simplu să verificăm dacă pinul e pe high logic și, dacă da, să trecem la următoarea viteză a ventilatorului. În fracțiunea de secundă în care un om apasă și eliberează butonul, microcontrolerul ar putea trece de mii de ori prin codul care verifică pinul, schimbând viteza ventilatorului la fiecare verificare din buclă. Viteza la care ar rămâne ventilatorul ar fi curată loterie. În schimb, trebuie să căutăm tranziția de la low la high, pentru că ea are loc o singură dată la fiecare apăsare a butonului. De fapt, asta arată și de ce e nevoie de debounce la întrerupător. Fără el, o singură apăsare ar putea produce peste o duzină de fronturi de la low la high, din cauza vibrației contactelor întrerupătorului, iar ventilatorul ar ajunge la o viteză la întâmplare. Un mod de a detecta frontul crescător e să folosim două variabile, una pentru starea curentă a întrerupătorului și alta pentru starea lui anterioară (adică starea măsurată imediat înaintea celei curente). Dacă starea curentă e high (pornit sau apăsat) și starea anterioară e low (oprit sau neapăsat), atunci știm că am detectat un front crescător și ne putem face prelucrarea. Observă că, la următoarea iterație a buclei, starea curentă va fi high, dar acum și starea anterioară va fi high (adică fosta stare curentă, din iterația dinainte), așa că nu se face nicio prelucrare. În acest punct nu contează cât timp își ține utilizatorul degetul pe buton, pentru că toate stările curente și anterioare vor fi high. Când utilizatorul eliberează în sfârșit butonul, starea curentă va fi low, iar cea anterioară high. Acesta e frontul descrescător și, din nou, nu avem nevoie să-l prelucrăm. Următoarea iterație a buclei va da low și pentru starea curentă, și pentru cea anterioară, fără nimic de prelucrat. În cele din urmă, când utilizatorul apasă din nou butonul, vom vedea o stare curentă high cu o stare anterioară low și vom prelucra acest front.

Vom avea nevoie de trei variabile pentru stări, și anume stările curentă și anterioară ale butonului și încă una pentru LED-uri (care indică viteza ventilatorului). La butoane ne putem gândi ca la niște variabile booleene (0/1), iar variabila LED-urilor va merge de la 0 până la 3, 0 fiind „oprit” și 3 fiind „mare”. Ca să fie simplu, vom folosi variabile globale pentru ele; niște `unsigned char`-uri se potrivesc de minune. Cele patru LED-uri vor fi puse la pinii 8 până la 11 de pe Arduino Uno (PORTB.0:3), iar butonul va fi conectat la pinul 12 (PORTB.4). Funcția `setup()` va trebui să stabilească direcțiile corecte pentru acești biți ai portului. Asta ar cere cinci apeluri separate la `pinMode()`, dar numai două operații simple dacă lucrăm direct. Iată partea de început:

```c
// declare the state variables and initialize at 0 for “off”
unsigned char currentstate=0;
unsigned char priorstate=0;
unsigned char ledstate=0;

// define some values for the LED/fan state. These are conveniently
// chosen to be the FAN/LED bit positions in PORTB
#define FAN_OFF	0
#define FAN_LO	1
#define FAN_MED	2
#define FAN_HIGH	3

// declare bit masks for the four LED bits and pushbutton
#define LED_OFF  0x01
#define LED_LOW  0x02
#define LED_MED  0x04
#define LED_HIGH 0x08
#define PBUTTON  0x10

// the LED_XXX masks could also be defined like so:
// #define LED_OFF (1<<FAN_OFF)

// a convenience
#define LED_ALL  (LED_OFF|LED_LOW|LED_MED|LED_HIGH)


setup()
{
	// set for output
	DDRB |= LED_ALL;
	// set for input
	DDRB &= ~PBUTTON;

	// light up the “off” LED
	PORTB |= LED_OFF;
	// by default, outputs are 0 but if for some reason the other
	// LEDs could be on, be sure to set them to off before continuing
	// PORTB &= ~(LED_LOW|LED_MED|LED_HIGH);
}
```

Codul din buclă trebuie să verifice dacă apare perechea potrivită de stare curentă/stare anterioară. Dacă nu o găsește, nu e nimic de făcut. Dacă o găsește, trebuie să stingem LED-ul existent, apoi să verificăm starea curentă a LED-ului/ventilatorului, să o incrementăm la starea următoare și să aprindem LED-ul acela. Sunt câteva moduri de a face asta. Primul e poate o soluție evidentă, care folosește o construcție switch/case. A doua metodă e puțin („a bit”) mai compactă (joc de cuvinte intenționat).

```c
loop()
{
	// get current button state
	currentstate = PINB & PBUTTON;

	// do we have a positive going edge?
	if( currentstate && !priorstate )
	{
		switch( ledstate )
		{
			case FAN_OFF:
				PORTB &= ~LED_OFF;  // turn off old LED
				PORTB |= LED_LOW;	  // turn on new LED
				ledstate = FAN_LOW; // increment speed
				break;

			case FAN_LOW:
				PORTB &= ~LED_LOW;
				PORTB |= LED_MED;
				ledstate = FAN_MED;
				break;

			case FAN_MED:
				PORTB &= ~LED_MED;
				PORTB |= LED_HIGH;
				ledstate = FAN_HIGH;
				break;

			case FAN_HIGH:
				PORTB &= ~LED_HIGH;
				PORTB |= LED_OFF;
				ledstate = FAN_OFF;
				break;
		}
	}

	// update state for next loop iteration
	priorstate = currentstate;
}
```

Versiunea alternativă o găsești pe pagina următoare. Observă cât cod se economisește. În loc să verificăm fiecare stare a ventilatorului, stingem toate LED-urile și incrementăm starea ventilatorului. Dacă prin incrementare starea ar trece de maxim, avem grijă să o punem pe oprit. Această stare nouă ne spune ce LED să aprindem. Versiunea asta merge cu puțin cod datorită felului în care ne-am ales pozițiile biților. Asta nu e mereu posibil (sau măcar de dorit), dar poate fi o tehnică utilă din când în când.

```c
loop()
{
	// get current button state
	currentstate = PINB & PBUTTON;

	// do we have a positive going edge?
	if( currentstate && !priorstate )
	{
		// increment to new state
		if( ledstate < FAN_HIGH )
			ledstate++;
		else
			ledstate = FAN_OFF;

		// lazy: turn off all LEDs
		PORTB &= ~LED_ALL;
		// turn on new LED
		PORTB |= (1<<ledstate);
	}

	// update state for next loop iteration
	priorstate = currentstate;
}
```

## 24.3 Exercițiu {#243-exercise}

În încheiere, iată o întrebare interesantă. Dacă întrerupătorul round-robin ar avea multe stări, să zicem vreo duzină, un singur buton de incrementare s-ar putea dovedi puțin frustrant pentru utilizator. De exemplu, dacă trece din greșeală de setarea dorită, e nevoit să facă iar tot turul ca, practic, „să dea înapoi”. Ca să rezolvăm asta, am putea adăuga un buton de decrementare lângă butonul de incrementare pe care îl avem deja. Cum ar trebui modificat exemplul de cod de mai sus ca să răspundă la o configurație cu două butoane? Dacă la început ți se pare o provocare prea mare, împarte-o în două. Mai întâi, gândește-te cum ar trebui modificat codul de mai sus ca butonul care crește viteza ventilatorului să devină un buton care o scade. Adică, în loc ca apăsările să producă secvența *oprit-mică-medie-mare-oprit* etc., implementează butonul așa încât să producă *oprit-mare-medie-mică-oprit* etc. Odată ce ai terminat asta, stabilește cum combini această implementare nouă cu exemplul de cod existent.

![Bandă desenată xkcd. Cineva întreabă: „Hei, îmi faci și mie un bine?” („Hey, can you do me a favor?”) Celălalt personaj răspunde „Comentat!” („Commented!”) și ridică mâna cu degetele ca două linii oblice, semnul de comentariu din cod. Primul zice „Ăă?” („Huh?”), apoi, acum verde ca un comentariu în cod: „Stai, ce înseamnă de fapt gestul ăsta?” („Wait, what does that gesture even mean?”)](pictures/xkcd-156-commented.png)

[http://xkcd.com/156/](http://xkcd.com/156/)

[^1]: [http://arduino.cc/en/Reference/DigitalRead](http://arduino.cc/en/Reference/DigitalRead)
