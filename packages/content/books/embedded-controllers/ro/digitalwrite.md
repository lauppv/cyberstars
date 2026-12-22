# Bits & Pieces: digitalWrite() {#bits--pieces-digitalwrite}

„Scrierea într-un port” înseamnă că vrem să controlăm un dispozitiv extern. Asta poate presupune setarea sau ștergerea unui singur bit, ca să pornim un LED sau un motor. Poate fi nevoie și de un grup de biți, de exemplu ca să trimitem cod ASCII byte cu byte sau ca să scriem cuvinte de date către un convertor digital-analog (DAC) extern. Este important să ții minte că microcontrolerul poate absorbi sau furniza (sink/source) doar un curent limitat pe fiecare pin (40 mA pentru fiecare pin al lui ATmega 328P, dar nu mai mult de 200 mA în total pentru cip). Astfel, e posibil să alimentezi câteva LED-uri la câte 10 mA printr-o conexiune directă, formată dintr-un rezistor de limitare a curentului și LED, dar nu e posibil să pornești nici măcar un motor de curent continuu relativ mic. Sarcinile cu curent (sau tensiune) mai mare vor avea nevoie de un fel de driver sau de circuit de interfață. Vom sări peste discuția aceea și ne vom concentra aici doar pe partea de cod.

Cum pinii porturilor de ieșire pot fi doar în starea high sau low, ei se numesc ieșiri digitale. Deși se pot genera semnale analogice, fie prin modulare în lățime a pulsurilor, fie cu circuite externe suplimentare, pinii porturilor nu știu altceva decât high/low, adică digital. În general vorbind, majoritatea microcontrolerelor nu produc la pinii porturilor tensiuni analogice care variază continuu. Există însă și excepții. De exemplu, placa Arduino Due[^1] folosește procesorul Atmel SAM3X8E ARM Cortex-M3, care conține două DAC-uri interne pe 12 biți.

Înainte de scriere, portul trebuie configurat pentru direcția potrivită. Asta înseamnă să folosim fie `pinMode()`, fie registrul de direcție a datelor asociat, `DDRx`, ca să punem modul pe ieșire **înainte** să ne gândim să scriem date către un dispozitiv extern. Dacă e nevoie doar de un singur bit al portului, `pinMode()` este foarte simplă și robustă. Dacă trebuie controlați mai mulți biți împreună, poate fi mai ușor să mergi direct la `DDRx`.

Așa cum există două metode de a stabili modul de ieșire, la fel stau lucrurile și cu scrierea datelor propriu-zise; o metodă eficientă pentru biți individuali și alta pentru grupuri de biți.

Ca să scrii un singur bit, funcția `digitalWrite()` este o alegere bună. Iată documentația ei online, care se găsește la [http://arduino.cc/en/Reference/DigitalWrite](http://arduino.cc/en/Reference/DigitalWrite):

> **digitalWrite()**
>
> **Description**
>
> Write a [HIGH](http://arduino.cc/en/Reference/Constants) or a [LOW](http://arduino.cc/en/Reference/Constants) value to a digital pin.
>
> If the pin has been configured as an OUTPUT with **[pinMode](http://arduino.cc/en/Reference/PinMode)**(), its voltage will be set to the corresponding value: 5V (or 3.3V on 3.3V boards) for HIGH, 0V (ground) for LOW.
>
> If the pin is configured as an INPUT, writing a HIGH value with digitalWrite() will enable an internal 20K pullup resistor (see the [tutorial on digital pins](http://arduino.cc/en/Tutorial/DigitalPins)). Writing LOW will disable the pullup. The pullup resistor is enough to light an LED dimly, so if LEDs appear to work, but very dimly, this is a likely cause. The remedy is to set the pin to an output with the pinMode() function.
>
> **NOTE:** Digital pin 13 is harder to use as a digital input than the other digital pins because it has an LED and resistor attached to it that's soldered to the board on most boards. If you enable its internal 20k pull-up resistor, it will hang at around 1.7 V instead of the expected 5V because the onboard LED and series resistor pull the voltage level down, meaning it always returns LOW. If you must use pin 13 as a digital input, use an external pull down resistor.
>
> **Syntax**
>
> digitalWrite(pin, value)
>
> **Parameters**
>
> pin: the pin number
>
> value: [HIGH](http://arduino.cc/en/Reference/Constants) or [LOW](http://arduino.cc/en/Reference/Constants)
>
> **Returns**
>
> none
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

*Figura 22.1, documentația digitalWrite*

Din codul de exemplu se vede că e destul de ușor de folosit. Pur și simplu stabilești întâi direcția, apoi scrii la notația de pin Arduino potrivită. Ține minte, notațiile pinilor sunt numerele scrise lângă conectorii de pe placa Uno, **nu** numerele biților de port de pe ATmega 328P! Merită să recitești nota din referință despre pinul Arduino 13. Pinul 13 este legat fix la un LED de semnalizare montat pe suprafața plăcii, chiar lângă pinul cu pricina. Asta mai înseamnă și că totalul de curent pe care îl poate furniza pinul 13 este ceva mai mic, pentru că mereu se va duce curent și în LED. Pinul Arduino 13 este bitul 5 din PORTB (scris uneori prescurtat PORTB.5).

Deci, ce face de fapt funcția `digitalWrite()`? Iată codul pentru `digitalWrite()`, puțin aranjat, ca să-ți încânte privirea[^2]:

```c
void digitalWrite( uint8_t pin, uint8_t val )
{
	uint8_t timer, bit, port, oldSREG;
	volatile uint8_t *out;

	timer = digitalPinToTimer( pin );
	bit =   digitalPinToBitMask( pin );
	port =  digitalPinToPort( pin );

	if (port == NOT_A_PIN) return;

	if (timer != NOT_ON_TIMER)	turnOffPWM( timer );

	out = portOutputRegister( port );

	oldSREG = SREG;
	cli();

	if (val == LOW)	*out &= ~bit;
	else			*out |= bit;

	SREG = oldSREG;
}
```

*Figura 22.2, codul digitalWrite*

Să-l desfacem bucată cu bucată, bit cu bit. După declarațiile inițiale de date vedem un grup de apeluri de funcții care traduc notația de pin Arduino în porturile, biții și timerele potrivite de pe ATmega 328P. (De treaba cu timerele ne ocupăm imediat.) Secțiunea se încheie cu o verificare de eroare. Dacă pinul specificat nu există, funcția se oprește și nu face nimic.

```c
	timer = digitalPinToTimer( pin );
	bit =   digitalPinToBitMask( pin );
	port =  digitalPinToPort( pin );

	if (port == NOT_A_PIN) return;
```

Controllerele din seria AVR, ca majoritatea controllerelor, conțin timere/numărătoare interne. Acestea îi permit controllerului să cronometreze precis evenimente sau să producă semnale sub formă de pulsuri (mai exact, modulare în lățime a pulsurilor). Sistemul Arduino preconfigurează cu timere șase dintre ieșirile disponibile, pentru a fi folosite cu funcția `analogWrite()`. Cum nu toți pinii au această posibilitate, trebuie să traducem pinul Arduino într-un timer asociat, cu funcția `digitalPinToTimer()`. Vom privi mai îndeaproape timerele mai târziu, dar deocamdată e important doar să înțelegi că orice timer asociat trebuie oprit înainte să putem folosi funcția noastră de bază de scriere digitală.

```c
	if (timer != NOT_ON_TIMER)	turnOffPWM( timer );
```

Codul care oprește funcția PWM nu e cu mult mai mult decât o instrucțiune `switch/case`. Apelul `cbi()` este folosit ca să șteargă un anumit bit dintr-un port, în cazul de față registrul de control al timer-ului/numărătorului asociat (`TCCRx`). Mai multe informații găsești la [http://playground.arduino.cc/Main/AVR](http://playground.arduino.cc/Main/AVR).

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

După asta, portul Arduino specificat este tradus într-un registru de ieșire, adică `PORTx`.

```c
	out = portOutputRegister( port );
```

Cum am văzut și la `pinMode()`, registrul de stare este salvat, bitul global de întreruperi este șters, prin apelul `cli()`, ca să dezactiveze toate întreruperile, apoi între portul dorit (`PORTx`) și complementul măștii de biți se face un ȘI, ca bitul să fie șters (adică pus pe low), sau între port și masca de biți se face un SAU, ca bitul să fie setat (adică pus pe high). Registrul de stare este readus apoi la starea inițială:

```c
	oldSREG = SREG;
	cli();

	if (val == LOW)	*out &= ~bit;
	else			*out |= bit;

	SREG = oldSREG;
```

Cam asta e tot. Acum, dacă vrei să scrii o grămadă de biți la un grup de conexiuni ale portului de ieșire, poți pur și simplu să cauți portul corespunzător acelor pini Arduino (adică `PORTx`) și să setezi sau să ștergi biții direct. De exemplu, dacă vrei să ștergi biții 0, 1 și 4 ai portului B (adică 00010011 sau 0x13), ai putea face așa (presupunând că niciun timer nu e activ):

```c
	PORTB &= ~0x13;	// clear bits
```

sau, ca să-i setezi:

```c
	PORTB |= 0x13;	// set bits
```

Asta ar lăsa ceilalți biți complet neatinși. În schimb, să zicem că vrei să pui în cei patru biți de jos (adică de la 0 la 3) tiparul binar 0101. Acesta este echivalent cu 0x05. Ai putea face așa:

```c
	PORTB = (PORTB & 0xf0)| 0x05;
```

Prima bucată șterge cei patru biți de jos, iar partea de la urmă pune tiparul binar. E de preferat față de a șterge biții 1 și 3 și a seta apoi biții 0 și 2, pentru că așa ar apărea două seturi distincte de tensiuni de ieșire la pinii externi. E drept, primul set va exista doar foarte puțin timp, dar asta poate crea probleme în unele aplicații.

[^1]: [http://arduino.cc/en/Main/ArduinoBoardDue](http://arduino.cc/en/Main/ArduinoBoardDue)

[^2]: Originalul se găsește în fișierul wiring_digital.c
