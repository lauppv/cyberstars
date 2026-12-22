# Bits & Pieces: pinMode() {#bits--pieces-pinmode}

**Sau „Programarea direcțiilor porturilor și bicicleta ta”**

În acest tur începem să ne uităm la IO-ul digital. IO-ul digital ne va permite să citim starea unui pin de intrare și să producem un high sau un low logic la un pin de ieșire. Printre exemple se numără citirea stării unui întrerupător extern și pornirea și oprirea unui LED sau a unui motor.

Dacă fiecare posibilă conexiune externă dintre un microcontroler și lumea exterioară ar avea firul ei dedicat, capsulele controllerelor ar avea un număr uriaș de pini. ATmega 328P de pe placa Uno are patru porturi de 8 biți plus conexiuni pentru alimentare, masă și altele asemenea, și totuși are doar 28 de pini fizici. Cum e posibil? Simplu, *multiplexăm* pinii, adică îi dăm fiecăruia mai multe utilizări. Dacă, de exemplu, ne-am uita la bitul 0 al portului IO B, el duce la un singur pin extern. Acest pin poate fi programat să se comporte fie în modul de intrare (citire), fie în modul de ieșire (scriere). În general, fiecare bit al unui port poate fi programat independent; unii ca intrare, alții ca ieșire, sau toți la fel. Evident, înainte să folosim un port, trebuie să-i spunem controllerului cum să se comporte acesta. În sistemul Arduino, asta se face de obicei printr-un apel la funcția de bibliotecă `pinMode()`. Iată descrierea funcției din referința online[^1]:

> **pinMode()**
>
> **Description**
>
> Configures the specified pin to behave either as an input or an output. See the description of [digital pins](http://arduino.cc/en/Tutorial/DigitalPins) for details on the functionality of the pins.
>
> As of Arduino 1.0.1, it is possible to enable the internal pullup resistors with the mode INPUT_PULLUP. Additionally, the INPUT mode explicitly disables the internal pullups.
>
> **Syntax**
>
> pinMode(pin, mode)
>
> **Parameters**
>
> pin: the number of the pin whose mode you wish to set
>
> mode: [INPUT](http://arduino.cc/en/Reference/Constants), [OUTPUT](http://arduino.cc/en/Reference/Constants), or [INPUT_PULLUP](http://arduino.cc/en/Reference/Constants). (see the [digital pins](http://arduino.cc/en/Tutorial/DigitalPins) page for a more complete description of the functionality.)
>
> **Returns**
>
> None

*Figura 21.1, documentația pinMode*

Deci, mai întâi ar trebui să gândim în termeni de număr de pin Arduino, nu de număr de bit al portului. Mai jos este un tabel cu notațiile pinilor de pe Arduino Uno și numele porturilor și pinilor corespunzători de pe ATmega 328P.

| Notația Arduino | Notația IO de uz general | Comentariu |
| --- | --- | --- |
| A0 | PORTC bitul 0 | intrarea ADC 0 |
| A1 | PORTC bitul 1 | intrarea ADC 1 |
| A2 | PORTC bitul 2 | intrarea ADC 2 |
| A3 | PORTC bitul 3 | intrarea ADC 3 |
| A4 | PORTC bitul 4 | intrarea ADC 4 |
| A5 | PORTC bitul 5 | intrarea ADC 5 |
| 0 | PORTD bitul 0 | RX |
| 1 | PORTD bitul 1 | TX |
| 2 | PORTD bitul 2 |  |
| 3 | PORTD bitul 3 | PWM |
| 4 | PORTD bitul 4 |  |
| 5 | PORTD bitul 5 | PWM |
| 6 | PORTD bitul 6 | PWM |
| 7 | PORTD bitul 7 |  |
| 8 | PORTB bitul 0 |  |
| 9 | PORTB bitul 1 | PWM |
| 10 | PORTB bitul 2 | PWM |
| 11 | PORTB bitul 3 | PWM |
| 12 | PORTB bitul 4 |  |
| 13 | PORTB bitul 5 | LED integrat |

*Figura 21.2, definițiile pinilor Arduino Uno*

Convenția de nume este destul de logică, dar nu chiar perfectă. Observă că notațiile de la A0 la A5 sunt pentru intrările analogice, iar restul sunt pentru IO digital. A0 până la A5 sunt, de fapt, constante globale predefinite, care corespund unor valori numerice (de exemplu, A0 este 14 pe Uno; vezi fișierul pins_arduino.h pentru detalii). Trebuie spus și că aceste canale analogice sunt doar de intrare. Controllerul nu poate produce singur tensiuni analogice care variază continuu. Asta nu înseamnă că e imposibil să obții control analogic, ci doar că va cere ceva mai multă muncă (cum vom vedea destul de curând).

Practic vorbind, convenția de nume a pinilor nu e chiar atât de rea, pentru că pinii sunt etichetați direct pe placă, vezi Figura 21.3.

![O placă Arduino Uno văzută de sus, cu numerele pinilor scrise lângă conectori](pictures/figure-21-3.png "Figura 21.3, Arduino Uno")

De exemplu, chiar deasupra logo-ului Arduino Uno poți zări un „8” lângă un pin aflat la marginea unui conector cu 10 pini. Conform tabelului de mai sus, acesta este bitul 0 al portului B. Ca să pui acest conector în modul de ieșire, pentru a comanda un circuit extern, ai putea scrie:

```c
pinMode( 8, OUTPUT );
```

OK, dar dacă folosim acest controller într-un sistem care nu e Arduino? Și există o cale mai rapidă de a face asta (ca execuție a codului)? Să ne uităm la codul acestei funcții. Se găsește într-un fișier numit wiring_digital.c. Iată bucățile relevante (ușor modificate, ca unele părți să fie puțin mai clare):

```c
void pinMode(uint8_t pin, uint8_t mode)
{
	uint8_t bit, port, oldSREG;
	volatile uint8_t *reg, *out;


	bit = digitalPinToBitMask( pin );
	port = digitalPinToPort( pin );

	if (port == NOT_A_PIN) return;  // bad pin # requested

	reg = portModeRegister( port );
	out = portOutputRegister( port );

	if (mode == INPUT)
	{
		oldSREG = SREG;
		cli();
		*reg &= ~bit;
		*out &= ~bit;
		SREG = oldSREG;
	}
	else
	{
		if (mode == INPUT_PULLUP)
		{
			oldSREG = SREG;
			cli();
			*reg &= ~bit;
			*out |= bit;
			SREG = oldSREG;
		}
		else // must be OUTPUT mode
		{
			oldSREG = SREG;
			cli();
			*reg |= bit;
			SREG = oldSREG;
		}
	}
}
```

*Figura 21.4, codul pinMode*

După declararea câtorva variabile locale, numărul de pin Arduino specificat este decodat atât într-un port, cât și în masca de biți asociată lui, de funcțiile `digitalPinTo…()`. Dacă se specifică un pin care nu există pe acest procesor, `port` va primi o valoare de eroare, așa că verificăm asta și ieșim din funcție dacă e cazul. Ce e o mască de biți a unui port? E doar o valoare pe 8 biți, numai cu 0, în afară de un 1 pe poziția bitului dorit (uneori e complementul acesteia, adică numai 1 cu un 0; depinde dacă vrei să setezi, să ștergi, să faci ȘI sau SAU). Funcțiile `port…Register()` fac operații de decodare asemănătoare. De exemplu, așa-numitul „registru de mod al portului” (port mode register) este mai cunoscut ca registrul de direcție a datelor, sau DDR. ATmega 328P are trei, de la `DDRB` la `DDRD`. Setarea unui bit pune modul pe ieșire (scriere), iar ștergerea lui îl pune în modul de intrare (citire).

Aceste patru „funcții” sunt, de fapt, tabele de căutare deghizate în funcții. E vorba doar de un acces la un array umplut cu valorile potrivite. Accesarea unui array este mult mai rapidă decât apelarea unei funcții. Ia, de pildă, funcția `portModeRegister()`, care, primind un indicator de port, va returna portul propriu-zis de direcție a datelor, cu care putem lucra (de exemplu, `DDRC`). Ea este definită astfel:

```c
#define portModeRegister(P)
	( (volatile uint8_t *)( pgm_read_word( port_to_mode_PGM + (P))) )
```

`port_to_mode_PGM` se dovedește a fi un array[^2] umplut cu simbolul de eroare predefinit și cu adresele registrelor de direcție a datelor corespunzătoare:

```c
const uint16_t PROGMEM port_to_mode_PGM[] = {
	NOT_A_PORT,
	NOT_A_PORT,
	(uint16_t) &DDRB,
	(uint16_t) &DDRC,
	(uint16_t) &DDRD,
};
```

`pgm_read_word` este o funcție specială, folosită pentru a citi valori din spațiul de program, nu din spațiul normal de date (ține minte, acest controller folosește o arhitectură Harvard, cu memorie separată).

Rezultatul final este că vom primi înapoi adresa registrului de direcție a datelor de care avem nevoie, iar pe acesta trebuie să-l accesăm ca să stabilim modul de intrare sau de ieșire.

Următoarea bucată de cod conține doar trei posibilități if/else, câte una pentru fiecare mod pe care l-am putea cere. Să ne uităm întâi la modul `OUTPUT`.

```c
		else
		{
			oldSREG = SREG;
			cli();
			*reg |= bit;
			SREG = oldSREG;
		}
```

Probabil cel mai important registru al unui microcontroler este *registrul de stare*, numit aici `SREG`. El conține o mulțime de biți flag care semnalează diverse stări. De exemplu, există un bit care arată că o operație aritmetică a făcut overflow (adică au fost prea puțini biți ca să încapă rezultatul). Există un bit care arată că rezultatul e negativ și așa mai departe. Unul dintre biți controlează dacă sistemul va răspunde sau nu la *întreruperi*. O întrerupere este un eveniment cu prioritate mare, care poate opri (întrerupe) execuția codului tău, în timp ce în locul lui rulează codul întreruperii (ISR, rutina de tratare a întreruperii). O întrerupere poate apărea oricând, chiar și când codul tău e în mijlocul a ceva important. Ca să prevenim asta, întâi salvăm conținutul curent al registrului de stare și apoi ștergem bitul de stare care permite apariția întreruperilor. Asta face apelul `cli()` (care, după cum se vede, este o expandare inline într-o singură instrucțiune în limbaj de asamblare numită, ai ghicit, `CLI`). Odată ce știm că nu vom fi întrerupți, putem umbla la DDR. `reg` este DDR-ul pentru portul respectiv. Facem un SAU între el și masca de biți care ne interesează, cu alte cuvinte, setăm acel bit. Asta alege direcția ca ieșire. La final, restaurăm conținutul inițial al registrului de stare, reactivând întreruperile (presupunând că bitul era setat de la bun început).

Așadar, când am scris la început

```c
pinMode( 8, OUTPUT );
```

Funcția a decodat pinul Arduino 8 ca fiind bitul 0 al portului B (adică `PORTB`). A stabilit și că DDR-ul corespunzător este `DDRB`. Masca pentru bitul 0 este 0x01, iar între ea și conținutul lui `DDRB` s-a făcut un SAU, alegând astfel pentru acel bit direcția de ieșire.

Clauza pentru modul `INPUT` este asemănătoare:

```c
	if (mode == INPUT)
	{
		oldSREG = SREG;
		cli();
		*reg &= ~bit;
		*out &= ~bit;
		SREG = oldSREG;
	}
```

Observă că aici se face un ȘI între DDR și complementul măștii de biți, ca să se șteargă bitul, ceea ce îl pune în modul de intrare. Acest cod șterge și același bit din registrul de ieșire, ceea ce dezactivează rezistorul de pull-up de la pinul extern. Spre deosebire de asta, observă că modul `INPUT_PULLUP` setează acest bit.

Grozave lucruri, desigur, dar dacă nu folosești un Arduino sau ai nevoie să faci asta mai repede? Dacă nu rulezi cod de întreruperi, poți umbla fără grijă direct la port și la DDR. Amintește-ți, voiam să pregătim bitul 0 al portului B pentru ieșire. Asta înseamnă că trebuie să setăm bitul 0 din `DDRB`.

```c
DDRB |= 0x01;
```

sau folosește macro-ul

```c
bitSet( DDRB, 0 );
```

Oricare și-ar face treaba, al doilea fiind probabil puțin mai clar și mai puțin predispus la erori. Și iată ceva foarte util de ținut minte: ce faci dacă trebuie să pui o grămadă de pini, sau chiar un port întreg, în modul de intrare sau de ieșire? Cu `pinMode()` ar trebui să faci câte un apel pentru fiecare pin. În schimb, dacă ai avea nevoie să pui cei șase biți de jos ai portului B în modul de ieșire[^3], ai putea scrie doar atât:

```c
DDRB |= 0x3f;	// set Uno pins 8 through 13 to OUTPUT mode
```

Înseamnă asta că n-ar trebui să folosim niciodată `pinMode()`? Nu! Am văzut că această funcție se potrivește perfect cu placa Arduino Uno și că este și mai robustă, și mai flexibilă. Doar că uneori o bicicletă ne e de mai mare folos decât un autovehicul și e bine că avem de ales.

[^1]: [http://www.arduino.cc/en/Reference/PinMode](http://www.arduino.cc/en/Reference/PinMode)

[^2]: Acestea se găsesc în avr/pgmspace.h și pins_arduino.h

[^3]: Ai putea face asta ca să scrii valori prin port în paralel, mai mulți biți deodată, de exemplu ca să alimentezi un DAC cu intrare paralelă.
