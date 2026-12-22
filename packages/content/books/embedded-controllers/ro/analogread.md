# Bits & Pieces: analogRead() {#bits--pieces-analogread}

## 26.1 Introducere {#261-introduction}

Așa cum vrem să citim starea unor simple întrerupătoare pornit/oprit, avem nevoie să citim și date care variază continuu (adică analogice). De obicei, asta înseamnă tensiunea de ieșire produsă de un senzor de vreun fel, cum ar fi un senzor de temperatură, de forță, de lumină etc. Foarte des, dispozitive pasive simple, precum celulele CdS sau senzorii FSR, sunt puse într-o rețea rezistivă în punte, a cărei tensiune de ieșire se va schimba odată cu mediul. O aplicație și mai simplă ar fi folosirea unui potențiometru legat la o sursă de tensiune fixă. Poziția potențiometrului ar fi controlată de utilizator și ar putea reprezenta o setare pentru aproape orice parametru imaginabil, cum ar fi volumul, luminozitatea, întârzierea, frecvența etc. Ca să citească mărimi analogice, ATmega 328P conține un singur convertor analog-digital de 10 biți, multiplexat pe șase canale de intrare. Pe placa Arduino Uno, intrările acestor ADC-uri se găsesc la pinii marcați de la A0 la A5. Mediul de dezvoltare Arduino conține două funcții utile pentru a le accesa, și anume `analogRead()` și `analogReference()`. Descrierile online ale funcțiilor sunt reluate mai jos:

> **analogRead()**[^1]
>
> **Description**
>
> Reads the value from the specified analog pin. The Arduino board contains a 6 channel (8 channels on the Mini and Nano, 16 on the Mega), 10-bit analog to digital converter. This means that it will map input voltages between 0 and 5 volts into integer values between 0 and 1023. This yields a resolution between readings of: 5 volts / 1024 units or, 0.0049 volts (4.9 mV) per unit. The input range and resolution can be changed using [analogReference](http://arduino.cc/en/Reference/AnalogReference)().
>
> It takes about 100 microseconds (0.0001 s) to read an analog input, so the maximum reading rate is about 10,000 times a second.
>
> **Syntax**
>
> analogRead( pin )
>
> **Parameters**
>
> pin: the number of the analog input pin to read from (0 to 5 on most boards, 0 to 7 on the Mini and Nano, 0 to 15 on the Mega)
>
> **Returns**
>
> int (0 to 1023)
>
> **Note**
>
> If the analog input pin is not connected to anything, the value returned by analogRead() will fluctuate based on a number of factors (e.g. the values of the other analog inputs, how close your hand is to the board, etc.).
>
> **See also**
>
> - [analogReference](http://arduino.cc/en/Reference/AnalogReference)()
> - [Tutorial: Analog Input Pins](http://arduino.cc/en/Tutorial/AnalogInputPins)
>
> **analogReference()**[^2]
>
> **Description**
>
> Configures the reference voltage used for analog input (i.e. the value used as the top of the input range). The options are:
>
> - DEFAULT: the default analog reference of 5 volts (on 5V Arduino boards) or 3.3 volts (on 3.3V Arduino boards)
> - INTERNAL: an built-in reference, equal to 1.1 volts on the ATmega168 or ATmega328 and 2.56 volts on the ATmega8 (*not available on the Arduino Mega*)
> - INTERNAL1V1: a built-in 1.1V reference (*Arduino Mega only*)
> - INTERNAL2V56: a built-in 2.56V reference (*Arduino Mega only*)
> - EXTERNAL: the voltage applied to the AREF pin (**0 to 5V only**) is used as the reference.
>
> **Syntax**
>
> analogReference( type )
>
> **Parameters**
>
> type: which type of reference to use (DEFAULT, INTERNAL, INTERNAL1V1, INTERNAL2V56, or EXTERNAL).
>
> **Returns**
>
> None.
>
> **Note**
>
> After changing the analog reference, the first few readings from analogRead() may not be accurate.
>
> **Warning**
>
> **Don't use anything less than 0V or more than 5V for external reference voltage on the AREF pin! If you're using an external reference on the AREF pin, you must set the analog reference to EXTERNAL before calling analogRead().** Otherwise, you will short together the active reference voltage (internally generated) and the AREF pin, possibly damaging the microcontroller on your Arduino board.
>
> Alternatively, you can connect the external reference voltage to the AREF pin through a 5K resistor, allowing you to switch between external and internal reference voltages. Note that the resistor will alter the voltage that gets used as the reference because there is an internal 32K resistor on the AREF pin. The two act as a voltage divider, so, for example, 2.5V applied through the resistor will yield 2.5 \* 32 / (32+5) = \~2.2V at the AREF pin.
>
> **See also**
>
> - [Description of the analog input pins](http://arduino.cc/en/Tutorial/AnalogInputPins)
> - [analogRead](http://arduino.cc/en/Reference/AnalogRead)()

*Figura 26.1, documentația analogRead și analogReference*

Funcția `analogRead()` se folosește cel mai bine ca un „instantaneu”, cu o singură conversie. E bună pentru interfețe simple cu utilizatorul și pentru aplicații de bază cu senzori. În general, `analogReference()` se apelează o singură dată, în faza de configurare și inițializare a programului. De asemenea, dacă nu ai un motiv serios să faci altfel, modul implicit e cel mai bun punct de pornire. El va da un domeniu de intrare de 5 volți vârf la vârf, cu o rezoluție pe bit de puțin sub 4,9 milivolți (5/1024). **E important de reținut că acest domeniu merge de la 0 volți la 5 volți, nu de la −2,5 volți la +2,5 volți.** În funcție de amplitudinea și de domeniul de frecvențe ale semnalului de la senzor, s-ar putea să fie nevoie de niște circuite de prelucrare la intrare, care să aplice un decalaj de curent continuu, să amplifice sau să reducă semnalul, să filtreze frecvențele extreme și așa mai departe.

Codul pentru `analogReference()` e cam cât se poate de simplu. Doar setează (și ascunde) o variabilă globală, pe care o va accesa funcția `analogRead()`:

```c
uint8_t analog_reference = DEFAULT;

void analogReference(uint8_t mode)
{
	analog_reference = mode;
}
```

Funcția `analogRead()` e puțin („a bit”) mai interesantă (de fapt, cu 10 biți mai interesantă). Din capitolul precedent am văzut că sistemului ADC îi sunt asociate mai multe registre. Pentru funcționarea cu o singură conversie, registrele importante includ `ADCSRA` (registrul A de control și stare al ADC-ului) și `ADMUX` (registrul de selecție al multiplexorului ADC). Biții registrelor sunt reluați mai jos, ca să-i ai la îndemână:

| `Register` | `Bit 7` | `Bit 6` | `Bit 5` | `Bit 4` | `Bit 3` | `Bit 2` | `Bit 1` | `Bit 0` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ADCSRA` | `ADEN` | `ADSC` | `ADATE` | `ADIF` | `ADIE` | `ADPS2` | `ADPS1` | `ADPS0` |
| `ADMUX` | `REFS1` | `REFS0` | `ADLAR` | `-` | `MUX3` | `MUX2` | `MUX1` | `MUX0` |

*Figura 26.2, biții ADC*

Amintește-ți și că registrele `ADCH` și `ADCL` conțin byte-ul de sus, respectiv byte-ul de jos al rezultatului. La `ADCSRA`, punerea lui `ADEN` pe 1 activează ADC-ul. Punerea lui `ADSC` pe 1 pornește o conversie. El va rămâne pe unu până când conversia se încheie, când hardware-ul îl readuce la zero. `ADIF` și `ADIE` se folosesc într-un mod bazat pe întreruperi, pe care nu-l discutăm aici. `ADATE` vine de la `AD A`uto `T`rigger `E`nable (activarea declanșării automate a ADC-ului) și permite declanșarea ADC-ului de la un semnal extern (nici pe acesta nu-l discutăm aici). `ADPSx` sunt biții de prescaler, care stabilesc viteza de conversie. Vezi capitolul precedent pentru detalii.

La `ADMUX`, `REFSx` stabilește sursa tensiunii de referință, unde 00 = folosește pinul `AREF`, 01 = folosește `VCC`, 10 = rezervat, 11 = folosește referința internă de 1,1 volți. Punerea lui `ADLAR` pe 1 aliniază la stânga cuvântul de 10 biți în registrele de rezultat `ADCH` și `ADCL` (adică cei șase biți de jos rămân nefolosiți). Punerea acestui bit pe 0 lasă rezultatul aliniat la dreapta (adică cei șase biți de sus sunt nefolosiți). Cei patru biți `MUXx` aleg ce canal de intrare e folosit pentru conversie. De exemplu, ca să citești de pe canalul 5, pune acești biți pe tiparul 0101.

Mai sunt disponibile și alte registre, cum ar fi `ADSRB` și `ACSR`, utile pentru alte moduri de funcționare. Totuși, pentru ce ne trebuie acum, nu sunt necesare.

Urmează codul, curățat ca să fie mai ușor de citit. Codul original conține un număr considerabil de `#ifdef`-uri, ca să meargă cu diferite microcontrolere.

```c
int analogRead(uint8_t pin)
{
	uint8_t low, high;

	if (pin >= 14) pin -= 14; // allow for channel or pin numbers

	// set the analog reference, input pin and clear left-justify (ADLAR)
	ADMUX = (analog_reference << 6) | (pin & 0x07);

	// start the conversion
	sbi(ADCSRA, ADSC);

	// ADSC is cleared when the conversion finishes
	while (bit_is_set(ADCSRA, ADSC));

	// read low and high bytes of result
	low  = ADCL;
	high = ADCH;

	// combine the two bytes
	return (high << 8) | low;
}
```

*Figura 26.3, codul analogRead*

Să ne uităm mai atent. Întâi se declară doi bytes fără semn, care vor ține conținutul registrelor de rezultat de sus și de jos; apoi se convertește argumentul pin. Observă folosirea nedocumentată fie a numerelor de canal, fie a numerelor de pin. Fii mereu precaut când folosești funcționalități nedocumentate.

```c
	uint8_t low, high;

	if (pin >= 14) pin -= 14; // allow for channel or pin numbers
```

În acest punct se setează referința (observă cum variabila globală `analog_reference` e deplasată în sus până la biții `REFSx`). Între numărul `pin` și 0x07 se face un ȘI pe biți, pentru siguranță, iar rezultatul e pus în `ADMUX` cu un SAU. Observă că rezultatul va fi aliniat la dreapta, pentru că `ADLAR` nu e pus pe 1.

```c
	ADMUX = (analog_reference << 6) | (pin & 0x07);
```

Conversia e pornită punând pe 1 bitul `AD S`tart `C`onversion (pornirea conversiei). `sbi()` e un macro care se reduce la o singură instrucțiune de tip „set bit” (pune bitul pe 1) în limbaj de asamblare. Apoi așteptăm până când bitul `ADSC` ajunge pe 0, ceea ce înseamnă că s-a încheiat conversia. Bucla `while` se numește, corect, o buclă de „așteptare activă” (busy wait); codul pur și simplu „stă” pe acel bit și îl verifică iar și iar, până când e pus în sfârșit pe 0. Asta face ca bucla să se termine. Și aici, `bit_is_set()` e un macro, care returnează `true` dacă bitul testat e pe unu și `false` dacă e pe zero.

```c
	// start the conversion
	sbi(ADCSRA, ADSC);

	// ADSC is cleared when the conversion finishes
	while ( bit_is_set(ADCSRA, ADSC) );
```

Conversia e acum încheiată. `ADCL` trebuie citit primul, pentru că citirea lui blochează ambele registre, `ADCL` și `ADCH`, până când e citit `ADCH`. Dacă faci invers, pot rezulta valori false. Cei doi bytes sunt apoi combinați într-un singur rezultat, un întreg de 16 biți, făcând un SAU pe biți între byte-ul de jos și byte-ul de sus deplasat la stânga. Cum datele din registrele de rezultat erau aliniate la dreapta, cei șase biți de sus vor fi zerouri în întregul returnat, așa că valorile de ieșire vor fi între 0 și 1023.

```c
	low  = ADCL;
	high = ADCH;

	// combine the two bytes
	return (high << 8) | low;
```

Cu valorile implicite ale prescaler-ului și cu costul apelului de funcție, rata maximă de conversie e de aproximativ 10 kHz, ceea ce e perfect acceptabil pentru o mulțime de utilizări. Funcția e destul de minimală și se folosește simplu, așa cum e. Ia-o ca ghid dacă vrei să produci date aliniate la stânga (pune pe 1 bitul `ADLAR`) sau să faci alte modificări simple. Dacă timpul e esențial și nu poți irosi cicluri de mașină cu bucla de așteptare activă de mai sus, o versiune bazată pe întreruperi sau una care rulează liber poate fi o alegere mai bună.

## 26.2 Un exemplu practic: maparea unui senzor {#262-a-practical-example-mapping-a-sensor}

Cum spuneam la început, sistemul de intrare analogică poate fi folosit ca să obții date de la o mulțime de senzori. O posibilă problemă e că tensiunile de ieșire ale senzorului s-ar putea să nu se „alinieze” comod cu domeniul de intrare al ADC-ului, deci va fi nevoie de un fel de scalare și decalare a datelor. Adică tensiunile de intrare vor trebui mapate pe un domeniu de valori numerice de ieșire dorite. Uneori asta se poate face cu hardware, dar alteori ajunge un simplu calcul matematic.

De exemplu, să presupunem că avem un senzor pe care îl vom folosi ca să măsurăm temperatura apei lichide la presiune standard. Specificațiile arată că senzorul va produce un volt la îngheț (32 de grade Fahrenheit) și trei volți la fierbere (212 grade Fahrenheit). Dacă folosim referința implicită, care dă un domeniu de intrare de la zero la cinci volți, vom folosi doar 40% din domeniul dinamic disponibil (adică doi volți din cinci). Ca să profităm din plin de ADC-ul de zece biți, ar trebui să trecem semnalul senzorului printr-un circuit de condiționare a semnalului, care să mapeze domeniul de ieșire de doi volți pe domeniul de intrare de cinci volți. Asta ar cere un amplificator cu o deplasare de nivel de un volt și un câștig în tensiune de 2,5. Adică scădem un volt din ieșirea senzorului și apoi înmulțim rezultatul cu 2,5. Astfel, ieșirea de un volt de la 32 de grade va produce zero volți, iar ieșirea de trei volți de la 212 grade va produce cinci volți. Pentru asta se poate proiecta un etaj modest, cu amplificator operațional sau cu tranzistoare discrete. La intrarea ADC-ului, domeniul total de 180 de grade va fi împărțit în 1024 de niveluri, ceea ce dă o rezoluție mai bună de 0,2 grade pe treaptă. Observă că valorile numerice de la ADC nu sunt valorile temperaturii. O temperatură de 32 de grade dă la ieșirea ADC-ului zero, iar 212 grade produc 1023. Dacă trebuie să afișăm temperaturile în Fahrenheit, poate pe un afișaj multiplexat cu șapte segmente sau pe un LCD, va trebui să le mapăm. Asta se poate face cu o formulă simplă, la care ne vom uita imediat, sau cu funcția Arduino **[`map()`](http://www.arduino.cc/en/Reference/Map)**.

Dacă ne mulțumim cu o rezoluție mai modestă, putem folosi o simplă mapare în software. Dacă luăm ieșirea senzorului „așa cum e”, trebuie să acceptăm că vom avea doar 40% din rezoluția disponibilă în acest exemplu. Tot vom avea o rezoluție de aproximativ o jumătate de grad. Presupunând că ne ajunge, pentru afișajul numeric de care tocmai am vorbit nu trebuie decât să mapăm o tensiune de intrare de un volt la valoarea numerică 32 și o intrare de trei volți la valoarea numerică 212. Intrarea de un volt reprezintă o cincime din semnalul maxim de intrare al ADC-ului și ar produce o valoare de aproximativ 205. Intrarea de trei volți ar produce aproximativ 614. 205 reprezintă decalajul de 32 de grade, iar domeniul 614−205, adică 409, trebuie să reprezinte domeniul de temperatură de 180 de grade. Putem face asta cu o singură formulă mică:

```c
	// av is the value returned from analogRead() and
	// dv is the value to be displayed

	dv = 32+180*(av-205)/409;
```

Observă că acest calcul e făcut în întregime cu numere întregi, nu în virgulă mobilă, pentru cea mai bună viteză posibilă și cât mai puțin cod compilat. Pentru valori foarte mari ale variabilei `av`, produsul ar putea da overflow la un `unsigned int`, așa că ar fi nevoie de un calcul pe `long`. Observă că înmulțirea trebuie făcută înaintea împărțirii întregi, altfel se va produce o pierdere groaznică de precizie din cauza trunchierii. `dv` însuși ar putea fi în continuare un `short` (sau chiar un `unsigned char`), așa că puțin cast creativ ar putea da ceva de felul acesta:

```c
	dv = (short)(32+180*(long)(av-205)/409);
```

Cum folosim numere întregi, rezoluția temperaturii afișate va fi de un grad (cu trunchiere).

## 26.3 Exercițiu {#263-exercise}

Folosind un senzor care produce doi volți la îngheț și patru volți la fierbere, descrie un circuit care va scala ieșirea senzorului la un domeniu de intrare de la zero la cinci volți, împreună cu codul necesar ca să afișezi valorile asociate în Celsius (adică la doi volți se afișează 0, iar la patru volți se afișează 100).

[^1]: [http://arduino.cc/en/Reference/AnalogRead](http://arduino.cc/en/Reference/AnalogRead)

[^2]: [http://arduino.cc/en/Reference/AnalogReference](http://arduino.cc/en/Reference/AnalogReference)
