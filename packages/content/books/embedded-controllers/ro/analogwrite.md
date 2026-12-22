# Bits & Pieces: analogWrite() {#bits--pieces-analogwrite}

Deși unele microcontrolere mai avansate conțin un convertor digital-analog (DAC), care produce un semnal analogic de ieșire ce variază continuu, majoritatea nu au așa ceva. ATmega 328P de pe Uno e unul dintre cele care nu au. Atunci cum facem controllerul să producă semnale analogice? O metodă e să folosim un grup întreg de pini ai unui port, să zicem toți cei opt biți ai portului B, și să-i ducem direct la un DAC extern cu intrare paralelă. Apoi scriem fiecare byte la port, în ritmul dorit. DAC-ul (împreună cu un filtru trece-jos de reconstrucție) reface din aceste date un semnal neted. A doua metodă se bazează pe modularea în lățime a pulsurilor. Această schemă e folosită pe Uno și pe multe alte plăci Arduino. Reține că nu orice sarcină va funcționa corect cu un simplu semnal PWM. Unele sarcini pot cere o prelucrare în plus a semnalului PWM (cum ar fi filtrarea).

Cheia ca să înțelegi modularea în lățime a pulsurilor e să te gândești la „aria de sub curbă”. Să presupunem că avem un semnal în pulsuri de un volt, care ține cinci secunde, trece în low pentru cinci secunde și apoi se repetă. Aceeași arie s-ar obține cu un puls de cinci volți care stă în high doar o secundă din zece. Adică valoarea medie a oricăruia dintre pulsuri, de-a lungul a zece secunde, e de o jumătate de volt. La fel, dacă acel puls de cinci volți ar sta în high două secunde, atunci, de-a lungul perioadei de zece secunde, valoarea medie ar fi de un volt. Cu alte cuvinte: cu cât e mai mare factorul de umplere, cu atât e mai mare nivelul mediu al tensiunii. Dacă am accelera totul, iar pulsurile ar avea lățimi de milisecunde sau microsecunde și s-ar repeta iar și iar, am putea trece trenul de pulsuri printr-un filtru trece-jos și am obține rezultate care variază lin. Pentru unele sarcini, nici n-ar trebui să filtrăm rezultatul. Exemple ar fi comanda unui element rezistiv de încălzire, ca să controlăm temperatura, sau comanda unui LED, ca să controlăm luminozitatea.

Uno obține PWM cu ajutorul celor trei numărătoare interne ale sale. Fiecare dintre ele are o componentă A și una B, așa că se pot genera șase semnale PWM. Sistemul Arduino le configurează dinainte pentru tine. Îți dai seama ce pini pot face PWM doar uitându-te la placă. Pinii PWM au o tildă (\~) lângă numărul lor de pin Arduino. Funcția `analogWrite()` îți ia o grămadă de muncă de pe umeri. Iată documentația online, reluată ca să o ai la îndemână:

> **analogWrite()**[^1]
>
> **Description**
>
> Writes an analog value ([PWM wave](http://arduino.cc/en/Tutorial/PWM)) to a pin. Can be used to light a LED at varying brightnesses or drive a motor at various speeds. After a call to **analogWrite()**, the pin will generate a steady square wave of the specified duty cycle until the next call to **analogWrite()** (or a call to **digitalRead()** or **digitalWrite()** on the same pin). The frequency of the PWM signal is approximately 490 Hz.
>
> On most Arduino boards (those with the ATmega168 or ATmega328), this function works on pins 3, 5, 6, 9, 10, and 11. On the Arduino Mega, it works on pins 2 through 13. Older Arduino boards with an ATmega8 only support analogWrite() on pins 9, 10, and 11.
>
> The Arduino Due supports analogWrite() on pins 2 through 13, plus pins DAC0 and DAC1. Unlike the PWM pins, DAC0 and DAC1 are Digital to Analog converters, and act as true analog outputs.
>
> You do not need to call pinMode() to set the pin as an output before calling analogWrite().
>
> The *analogWrite* function has nothing to do with the analog pins or the *analogRead* function.
>
> **Syntax**
>
> analogWrite( pin, value )
>
> **Parameters**
>
> pin: the pin to write to.
>
> value: the duty cycle: between 0 (always off) and 255 (always on).
>
> **Returns**
>
> nothing
>
> **Notes and Known Issues**
>
> The PWM outputs generated on pins 5 and 6 will have higher-than-expected duty cycles. This is because of interactions with the millis() and delay() functions, which share the same internal timer used to generate those PWM outputs. This will be noticed mostly on low duty-cycle settings (e.g 0 - 10) and may result in a value of 0 not fully turning off the output on pins 5 and 6.
>
> **See also**
>
> - [analogRead](http://arduino.cc/en/Reference/AnalogRead)()
> - [analogWriteResolution](http://arduino.cc/en/Reference/AnalogWriteResolution)()
> - [Tutorial: PWM](http://arduino.cc/en/Tutorial/PWM)

*Figura 27.1, documentația analogWrite*

Pe scurt, apelezi analogWrite() doar cu pinul care te interesează și cu o valoare pentru factorul de umplere, care merge de la 0 (oprit) la 255 (pornit complet). Asta e tot. Dar de ce domeniul e de la 0 la 255 și nu cel la care te-ai aștepta, de la 0 la 100 la sută? Să ne uităm la cod, ca de obicei puțin curățat, ca să-ți fie mai ușor (codul original se găsește în fișierul wiring_analog.c):

```c
void analogWrite(uint8_t pin, int val)
{
	pinMode(pin, OUTPUT);

	if (val == 0)
	{
		digitalWrite(pin, LOW);
	}
 	else
	{
		if (val == 255)
		{
			digitalWrite(pin, HIGH);
		}
		else
		{

			switch( digitalPinToTimer(pin) )
			{
			case TIMER0A:
				// connect pwm to pin on timer 0, channel A
				sbi(TCCR0A, COM0A1);
				OCR0A = val; // set pwm duty
				break;

			case TIMER0B:
				// connect pwm to pin on timer 0, channel B
				sbi(TCCR0A, COM0B1);
				OCR0B = val; // set pwm duty
				break;

			// and so on for TIMER1A through TIMER2B

			case NOT_ON_TIMER:
			default:
				if (val < 128)
					digitalWrite(pin, LOW);
				else
					digitalWrite(pin, HIGH);
			}
		}
	}
}
```

*Figura 27.2, codul analogWrite*

Primul lucru pe care îl vedem e un apel la `pinMode()`, care garantează că pinul e configurat pentru ieșire. Deși am putea pur și simplu să le cerem programatorilor să facă ei acest apel înainte de fiecare folosire, e mai sigur să-l punem în interiorul funcției. Observă că, dacă ai folosi acest pin doar în acest mod, ai putea face apelul chiar tu, o singură dată, în rutina ta de configurare, și ai putea să-ți faci propria versiune de `analogWrite()`, fără această parte (și poate și fără alte câteva secțiuni), ca să mai scazi din timpul de execuție.

```c
	pinMode(pin, OUTPUT);
```

Codul face apoi o verificare rapidă, ca să vadă dacă vrem pornit complet sau oprit complet, caz în care renunță la timer și apelează direct `digitalWrite()`.

```c
	if (val == 0)
	{
		digitalWrite(pin, LOW);
	}
	else
	{


		if (val == 255)
		{
			digitalWrite(pin, HIGH);
		}
```

În acest punct, valoarea primită e sigur între 1 și 254. Pinul e convertit într-un timer și, printr-o instrucțiune `switch/case`, se activează registrul de control al timer-ului potrivit, iar valoarea factorului de umplere e încărcată în registrul de numărare asociat. Aceste timere sunt unități de opt biți. Prin urmare, pot ține valori între 0 și 255. De asta valoarea „factorului de umplere” merge de la 0 la 255, nu de la 0 la 100 la sută. (Tehnic vorbind, timer-ul unu e o unitate de 16 biți, dar aici e folosit cu opt.)

```c
		switch( digitalPinToTimer(pin) )
		{
			case TIMER0A:
				// connect pwm to pin on timer 0, channel A
				sbi(TCCR0A, COM0A1);
				OCR0A = val; // set pwm duty
				break;

			case TIMER0B:
				// connect pwm to pin on timer 0, channel B
				sbi(TCCR0A, COM0B1);
				OCR0B = val; // set pwm duty
				break;

			// and so on for TIMER1A through TIMER2B
```

În final, dacă `analogWrite()` e folosită pe un pin care nu are configurat un timer, funcția face și ea ce poate, adică apelează `digitalWrite()`. Orice valoare sub jumătate (128) va produce un low, iar orice valoare de la jumătate în sus va produce un high:

```c
			case NOT_ON_TIMER:
			default:
				if (val < 128)
					digitalWrite(pin, LOW);
				else
					digitalWrite(pin, HIGH);
```

Merită repetat că, pe plăcile Arduino care conțin un DAC intern, cum e Due, această funcție va produce semnale de ieșire cu adevărat analogice (codul pentru asta nu e arătat).

[^1]: [http://arduino.cc/en/Reference/AnalogWrite](http://arduino.cc/en/Reference/AnalogWrite)
