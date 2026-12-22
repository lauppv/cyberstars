```message
Ines: 4 miliamperi e mai bine decât 15. Dar noaptea are douăsprezece ore. Am refăcut calculul, și la patru dimineața Dusty e mort.
```

Un pui de somn nu ajunge. Dusty trebuie să doarmă ca lumea: ceasul oprit, urechile închise, totul
stins. Asta se numește **power-down**. Consumă 0,01 mA. De 1.500 de ori mai puțin decât treaz. Așa ar
putea dormi ani întregi.

Dar e o problemă. Dacă și ceasul e oprit, cine îl trezește?

### Paznicul de noapte

În interiorul cipului e un al doilea ceas, foarte simplu. Nu e exact și nu consumă aproape nimic.
Merge și când tot restul doarme. Se numește **watchdog** (câine de pază), și vei vedea în curând de
ce. Deocamdată e ceasul nostru deșteptător.

Îl potrivești printr-un registru. Cipul protejează registrul acesta, ca să nu-l schimbe nimeni din
greșeală: întâi trebuie să-l deblochezi, apoi ai o clipă în care poți scrie în el. E o rețetă, și
toată lumea o copiază:

```cpp
ISR(WDT_vect) {
}

void dormiOSecunda() {
  noInterrupts();
  wdt_reset();                              // numara de la zero
  WDTCSR = (1 << WDCE) | (1 << WDE);        // deblocheaza
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);   // suna peste o secunda
  interrupts();

  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}
```

Funcția întreruperii e goală, dar trebuie să fie acolo. E ușa pe care intră alarma. Dacă lipsește,
cipul o ia de la capăt cu totul.

### Unde s-a dus timpul?

Când te trezești dimineața, știi cât ai dormit? Doar dacă te uiți la un ceas. Ceasul lui Dusty a fost
oprit. `millis` a stat pe loc toată noaptea.

```cpp run
#include <avr/sleep.h>
#include <avr/wdt.h>

ISR(WDT_vect) {
}

void dormiOSecunda() {
  noInterrupts();
  wdt_reset();
  WDTCSR = (1 << WDCE) | (1 << WDE);
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);
  interrupts();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(millis());
  delay(50);
  dormiOSecunda();
}
```

Vine cam câte un rând pe secundă. Dar uită-te la numere. `millis` numără doar cele 50 de milisecunde
în care Dusty a fost treaz.

Deci dacă vrei să știi cât a trecut din noapte, numără tu. Știi de câte ori ai dormit și cât de mult
de fiecare dată.

### În somn nu se conduce

În power-down doarme și partea care face pulsurile pentru `analogWrite`, iar pinii roților rămân cum
erau. Dacă adormi cu roțile pornite, s-ar putea să se tot învârtă, și nu e nimeni treaz să le
oprească. Așa că Dusty se oprește înainte să doarmă și merge doar cât e treaz.

---

## Misiune: Toată noaptea

Programul tău are deja funcția `mergi()` din Partea 3, și `dormiOSecunda` la fel. Dusty stă în
adăpostul lui.

- O dată pe secundă, lampa de pe pinul 13 clipește **20 de milisecunde**, iar între timp Dusty
  doarme.
- După fiecare a **cincea** secundă de somn, trimite câte secunde ai dormit, fiecare număr pe rândul
  lui: `5`, apoi `10`, apoi `15`.

- În testul acesta noaptea se termină după **15** secunde de somn, adică `NOAPTE` de la începutul
  programului tău. Atunci Dusty nu mai doarme și pleacă la drum cu `mergi(200, 200)`.

Somnul nu trebuie să coste aproape nimic. În test, Dusty primește o baterie mititică pentru primele
zece secunde, și trebuie să rămână mai mult de **jumătate** din ea. Doar cu pui de somn nu ar ajunge.

**Rezultat așteptat**

O sclipire scurtă în fiecare secundă, un număr la fiecare cinci și o baterie care abia dacă observă.
Apoi noaptea se termină, și Dusty pleacă la drum. Un program care întreabă `millis` doarme și
dimineața.

```found-in
Te trezești, faci ceva mic, dormi la loc: asta e viața celor mai multe mașini mici.
- thermometer: O stație meteo din grădină se trezește o dată pe minut și își trimite valorile.
- lock: O încuietoare cu baterie doarme ani întregi între două chei.
- tractor: Senzorii dintr-un câmp măsoară solul o dată pe oră și dorm între timp.
```
