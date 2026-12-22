# Bits & Pieces: delay() {#bits--pieces-delay}

**sau Cum să pierzi vremea**

Uneori codul nostru trebuie să aștepte ceva sau să cronometreze evenimente. De exemplu, poate vrem să aprindem un LED câteva secunde și apoi să-l stingem. Am văzut cum controlăm un LED cu `digitalWrite()`, dar cum așteptăm câteva secunde? O metodă simplă e să facem o buclă goală. E o buclă care chiar nu face nimic altceva decât să piardă vremea. De exemplu, dacă știm că simpla incrementare, testare și ramificare dintr-o buclă durează o microsecundă, am putea scrie o funcție ca aceasta:

```c
void CheesyDelay( unsigned long msec )
{
  volatile unsigned long i;
  unsigned long endmsec = msec * 1000;

  for( i=0; i<endmsec; i++ );
}
```

Observă că precizăm câte milisecunde vrem să pierdem. Cum fiecare iterație a buclei durează o microsecundă, înmulțim cu 1000 ca să ajungem la milisecunde. Modificatorul `volatile` e important aici. El îi spune compilatorului să nu ne optimizeze codul agresiv, pentru că I ar putea fi modificat de cod care rulează în altă parte (de exemplu, într-o întrerupere). Altfel, compilatorul și-ar putea da seama că obține același rezultat final dacă ignoră bucla și face o simplă adunare. Problema cu această funcție e că întârzierea rezultată depinde foarte mult de microcontrolerul folosit și de frecvența semnalului lui de ceas. Dacă ai nevoie doar de o întârziere făcută la repezeală, merge și așa, dar o întârziere mult mai precisă obții cu funcția `delay()` și cu sora ei, `delayMicroseconds()`, a căror documentație e reluată mai jos.

> **delay()**[^1]
>
> **Description**
>
> Pauses the program for the amount of time (in miliseconds) specified as parameter. (There are 1000 milliseconds in a second.)
>
> **Syntax**
>
> delay( ms )
>
> **Parameters**
>
> ms: the number of milliseconds to pause (*unsigned long*)
>
> **Returns**
>
> nothing
>
> **Example**
>
> ```c
> int ledPin = 13;                 // LED connected to digital pin 13
>
> void setup()
> {
>   pinMode(ledPin, OUTPUT);      // sets the digital pin as output
> }
>
> void loop()
> {
>   digitalWrite(ledPin, HIGH);   // sets the LED on
>   delay(1000);                  // waits for a second
>   digitalWrite(ledPin, LOW);    // sets the LED off
>   delay(1000);                  // waits for a second
> }
> ```
>
> **Caveat**
>
> While it is easy to create a blinking LED with the delay() function, and many sketches use short delays for such tasks as switch debouncing, the use of delay() in a sketch has significant drawbacks. No other reading of sensors, mathematical calculations, or pin manipulation can go on during the delay function, so in effect, it brings most other activity to a halt. For alternative approaches to controlling timing see the [millis()](http://arduino.cc/en/Reference/Millis) function and the sketch sited below. More knowledgeable programmers usually avoid the use of delay() for timing of events longer than 10’s of milliseconds unless the Arduino sketch is very simple.
>
> Certain things *do* go on while the delay() function is controlling the Atmega chip however, because the delay function does not disable interrupts. Serial communication that appears at the RX pin is recorded, PWM ([analogWrite](http://arduino.cc/en/Reference/AnalogWrite)) values and pin states are maintained, and [interrupts](http://arduino.cc/en/Reference/AttachInterrupt) will work as they should.
>
> **See also**
>
> - [millis](http://arduino.cc/en/Reference/Millis)()
> - [micros](http://arduino.cc/en/Reference/Micros)()
> - [delayMicroseconds](http://arduino.cc/en/Reference/DelayMicroseconds)()
> - [Blink Without Delay](http://arduino.cc/en/Tutorial/BlinkWithoutDelay) example
>
> **delayMicroseconds()**
>
> **Description**
>
> Pauses the program for the amount of time (in microseconds) specified as parameter. There are a thousand microseconds in a millisecond, and a million microseconds in a second.
>
> Currently, the largest value that will produce an accurate delay is 16383. This could change in future Arduino releases. For delays longer than a few thousand microseconds, you should use delay() instead.
>
> **Syntax**
>
> delayMicroseconds(us)
>
> **Parameters**
>
> us: the number of microseconds to pause (*unsigned int*)
>
> **Returns**
>
> None
>
> **Caveats and Known Issues**
>
> This function works very accurately in the range 3 microseconds and up. We cannot assure that delayMicroseconds will perform precisely for smaller delay-times.
>
> As of Arduino 0018, delayMicroseconds() no longer disables interrupts.

*Figura 23.1, documentația delay*

Aceste funcții sunt legate și de alte două funcții, micros() și millis(), reluate mai jos:

> **millis()**
>
> **Description**
>
> Returns the number of milliseconds since the Arduino board began running the current program. This number will overflow (go back to zero), after approximately 50 days.
>
> **Parameters**
>
> None
>
> **Returns**
>
> Number of milliseconds since the program started (*unsigned long*)
>
> **Tip:**
>
> Note that the parameter for millis is an unsigned long, errors may be generated if a programmer tries to do math with other datatypes such as ints
>
> **micros()**
>
> **Description**
>
> Returns the number of microseconds since the Arduino board began running the current program. This number will overflow (go back to zero), after approximately 70 minutes. On 16 MHz Arduino boards (e.g. Duemilanove and Nano), this function has a resolution of four microseconds (i.e. the value returned is always a multiple of four). On 8 MHz Arduino boards (e.g. the LilyPad), this function has a resolution of eight microseconds.
>
> **Parameters**
>
> None
>
> **Returns**
>
> Number of microseconds since the program started (*unsigned long*)

*Figura 23.2, documentația millis și micros*

Toate aceste funcții se bazează pe faptul că sistemul Arduino configurează timerele în clipa în care placa e resetată. Unul dintre ele va fi folosit ca să genereze o întrerupere când numărătorul ajunge la overflow. Până la overflow trece un timp stabilit dinainte, care depinde de viteza ceasului. La rândul ei, întreruperea va actualiza trei variabile globale care țin evidența timpului de când rulează programul.

Să ne uităm mai întâi la codul de inițializare, împreună cu câteva definiții și declarații de variabile globale. Pe lângă acest timer, codul de inițializare le pregătește și pe celelalte pentru modularea în lățime a pulsurilor (prin funcția `analogWrite()`). Codul e destul de bine comentat și îl prezentăm fără alte explicații, doar cu o reamintire: `sbi()` e un macro care se reduce la o singură instrucțiune în limbaj de asamblare, cea care pune pe 1 un anumit bit dintr-un registru.

```c
#include "wiring_private.h"

// the prescaler is set so that timer0 ticks every 64 clock cycles, and the
// the overflow handler is called every 256 ticks.
#define MICROSECONDS_PER_TIMER0_OVERFLOW (clockCyclesToMicroseconds(64 * 256))

// the whole number of milliseconds per timer0 overflow
#define MILLIS_INC (MICROSECONDS_PER_TIMER0_OVERFLOW / 1000)

// the fractional number of milliseconds per timer0 overflow. we shift right
// by three to fit these numbers into a byte. (for the clock speeds we care
// about - 8 and 16 MHz - this doesn't lose precision.)
#define FRACT_INC ((MICROSECONDS_PER_TIMER0_OVERFLOW % 1000) >> 3)
#define FRACT_MAX (1000 >> 3)

volatile unsigned long timer0_overflow_count = 0;
volatile unsigned long timer0_millis = 0;
static unsigned char timer0_fract = 0;

void init()
{
	// this needs to be called before setup() or some functions won't
	// work there
	sei();

	// set timer 0 prescale factor to 64
	sbi(TCCR0B, CS01);
	sbi(TCCR0B, CS00);

	// enable timer 0 overflow interrupt
	sbi(TIMSK0, TOIE0);

	// timers 1 and 2 are used for phase-correct hardware pwm
	// this is better for motors as it ensures an even waveform
	// note, however, that fast pwm mode can achieve a frequency of up
	// 8 MHz (with a 16 MHz clock) at 50% duty cycle

	TCCR1B = 0;

	// set timer 1 prescale factor to 64
	sbi(TCCR1B, CS11);
	sbi(TCCR1B, CS10);

	// put timer 1 in 8-bit phase correct pwm mode
	sbi(TCCR1A, WGM10);

	// set timer 2 prescale factor to 64
	sbi(TCCR2B, CS22);

	// configure timer 2 for phase correct pwm (8-bit)
	sbi(TCCR2A, WGM20);


	// set a2d prescale factor to 128
	// 16 MHz / 128 = 125 KHz, inside the desired 50-200 KHz range.
	// XXX: this will not work properly for other clock speeds, and
	// this code should use F_CPU to determine the prescale factor.
	sbi(ADCSRA, ADPS2);
	sbi(ADCSRA, ADPS1);
	sbi(ADCSRA, ADPS0);

	// enable a2d conversions
	sbi(ADCSRA, ADEN);

	// the bootloader connects pins 0 and 1 to the USART; disconnect
	// them here so they can be used as normal digital i/o;
	// they will be reconnected in Serial.begin()
	UCSR0B = 0;
}
```

*Figura 23.3, codul de configurare a timerelor*

Acum să ne uităm la rutina de tratare a întreruperii. De fiecare dată când numărătorul ajunge la overflow (adică numărătorul de 8 biți încearcă să-l incrementeze pe 255 și revine la 0), el generează o întrerupere care apelează această funcție. În esență, tot ce face ea e să incrementeze variabilele globale declarate mai devreme.

```c
SIGNAL( TIMER0_OVF_vect )
{
	// copy these to local variables so they can be stored in
	// registers (volatile vars are read from memory on every access)
	unsigned long m = timer0_millis;
	unsigned char f = timer0_fract;

	m += MILLIS_INC;
	f += FRACT_INC;

	if (f >= FRACT_MAX)
	{
		f -= FRACT_MAX;
		m += 1;
	}

	timer0_fract = f;
	timer0_millis = m;
	timer0_overflow_count++;
}
```

*Figura 23.4, codul întreruperii de timer*

După cum probabil ai ghicit deja, funcțiile `millis()` și `micros()` nu fac decât să acceseze aceste variabile globale și să le returneze valorile. Pentru că în timpul acestui proces poate apărea o întrerupere, se copiază valoarea registrului de stare (`SREG`), bitul de activare globală a întreruperilor din registrul de stare e pus pe 0 cu apelul `cli()`, se face accesul (plus un mic calcul în plus pentru `micros()`), iar registrul de stare e readus la starea dinainte. Valoarea citită e apoi returnată celui care a apelat funcția.

```c
unsigned long millis()
{
	unsigned long m;
	uint8_t oldSREG = SREG;

	// disable interrupts while we read timer0_millis or we might get
	// an inconsistent value (e.g. in the middle of a write to
	// timer0_millis)

	cli();
	m = timer0_millis;
	SREG = oldSREG;

	return m;
}



unsigned long micros()
{
	unsigned long m;
	uint8_t t, oldSREG = SREG;

	cli();
	m = timer0_overflow_count;
	t = TCNT0;
	if ((TIFR0 & _BV(TOV0)) && (t < 255)) 	m++;
	SREG = oldSREG;

	return ((m << 8) + t) * (64 / clockCyclesPerMicrosecond());
}
```

*Figura 23.5, codul millis și micros*

Așadar, funcția `delay()` în sine e destul de simplă. Ea doar citește timpul curent, măsurat de la reset, și apoi intră într-o buclă de „așteptare activă” (busy wait), în care verifică și iar verifică timpul, până când diferența dintre cele două ajunge la valoarea cerută.

```c
void delay(unsigned long ms)
{
	uint16_t start;

	start = (uint16_t)micros();

	while (ms > 0)
	{
		if (((uint16_t)micros() - start) >= 1000)
		{
			ms--;
			start += 1000;
		}
	}
}
```

*Figura 23.6, codul delay*

Într-un fel, asta e doar o versiune ceva mai sofisticată a funcției noastre ieftine de la început. E mai precisă pentru că folosește numărătoarele interne, care sunt exacte și merg la o frecvență de ceas cunoscută. Versiunea în microsecunde a întârzierii e puțin mai complicată, mai ales pentru întârzieri scurte. Și ea face o așteptare activă, dar cu cod în limbaj de asamblare scris inline. Chiar și așa, întârzierile nu sunt foarte precise pentru perioade de doar câteva microsecunde. Comentariile din cod sunt instructive:

```c
/* Delay in microseconds. Assumes 8 or 16 MHz clock. */

void delayMicroseconds(unsigned int us)
{
	// for the 16 MHz clock on most Arduino boards
	// for a one-microsecond delay, simply return.  the overhead
	// of the function call yields a delay of approximately 1 1/8 us.
	if (--us == 0)
		return;

	// the following loop takes a quarter of a microsecond (4 cycles)
	// per iteration, so execute it four times for each microsecond of
	// delay requested.
	us <<= 2;

	// account for the time taken in the preceding commands.
	us -= 2;

	// busy wait
	__asm__ __volatile__ (
		"1: sbiw %0,1" "\n\t" // 2 cycles
		"brne 1b" : "=w" (us) : "0" (us) // 2 cycles
	);
}
```

*Figura 23.7, codul delayMicroseconds*

Problema majoră cu folosirea lui `delay()` e menționată în documentația lui online, și anume că, în timpul unei bucle de așteptare activă, nu se poate face nicio altă treabă. Controllerul practic „se învârte în gol”. O cale mai eficientă de a întârzia e să folosești direct funcția `millis()`. Ideea de bază e să verifici timpul cu `millis()` și apoi să faci ce ai de făcut în interiorul unei bucle, verificând la fiecare iterație cât timp a trecut. Iată un fragment de cod ca exemplu.

```c
	unsigned long currentMillis, previousMillis, intervalToWait;

	// intervalToWait could be a passed variable, global or define

	// initialize to current time
	previousMillis = millis();
	currentMillis = millis();

	while ( currentMillis - previousMillis < intervalToWait )
	{
		// do whatever you need to do here

		currentMillis = millis();
	}
```

În esență, ți-ai construit propriul „fel de” buclă de așteptare activă, dar cu codul de care ai nevoie înăuntru.

[^1]: [http://arduino.cc/en/Reference/Delay](http://arduino.cc/en/Reference/Delay)
