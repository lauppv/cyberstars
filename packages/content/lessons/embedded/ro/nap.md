```message
Ines: Am făcut calculul. Nu lampa e problema. Cipul e! Consumă de trei ori mai mult decât lampa, și nu face decât să aștepte.
```

Ce face cipul în timpul lui `delay(800)`? Ai crede că se odihnește. Nu. Se uită la ceas și întreabă:
„E gata? E gata? E gata?” De multe mii de ori, ca un copil pe bancheta din spate a mașinii. Și asta
costă la fel de mult ca munca grea.

Un cip poate să **doarmă**. Se oprește unde e și nu face nimic, până îl trezește ceva.

### Cu ochii închiși și urechile deschise

Există mai multe feluri de somn, unele ușoare, altele adânci. Cel mai ușor se numește **idle**.
Doarme doar partea care îți rulează programul. Ceasul merge mai departe, iar portul serial tot
ascultă.

```cpp
#include <avr/sleep.h>

set_sleep_mode(SLEEP_MODE_IDLE);   // o data, in setup
sleep_mode();                      // noapte buna
```

`sleep_mode()` e o funcție ca oricare alta. Doar că durează mai mult până se întoarce. Programul tău
stă pe linia aceea și doarme. Când se trezește, continuă cu linia următoare.

### Cine îl trezește?

O întrerupere, oricare ar fi ea. Și există una pe care n-ai observat-o niciodată: cam o dată pe
milisecundă, ceasul din spatele lui `millis` îți întrerupe programul ca să numere mai departe.

Deci puiul de somn ține cel mult o milisecundă. Nu e o problemă. Te culci la loc:

```cpp run
#include <avr/sleep.h>

long ture;

void setup() {
  Serial.begin(9600);
  set_sleep_mode(SLEEP_MODE_IDLE);
}

void loop() {
  ture = 0;
  unsigned long inceput = millis();
  while (millis() - inceput < 1000) {
    ture++;
    sleep_mode();
  }
  Serial.println(ture);
}
```

Într-o secundă s-a trezit cam de o mie de ori și s-a uitat la ceas. Acum pune două slash-uri în fața
lui `sleep_mode();` și rulează din nou. Atât de des se uită când e treaz.

Când doarme consumă 4 mA, treaz 15. Timpul dintre două sclipiri e același. Doar că acum nu mai costă
atât de mult.

### Dar roțile?

Se învârt în continuare. În idle ceasul merge, și odată cu el și partea care face pulsurile pentru
`analogWrite`. Deci Dusty poate să ațipească și în timp ce merge. Roțile nu observă.

### Fă-ți propriul delay

Poți face o funcție care așteaptă ca `delay`, dar doarme cât timp așteaptă. Apoi, în rest, trebuie
să schimbi un singur cuvânt.

---

## Misiune: Aceeași lumină, mai ieftin

Programul tău are deja funcția `mergi()` din Partea 3.

1. Mai întâi Dusty merge la adăpost: **o secundă** cu `mergi(200, 200)`, apoi se oprește.
2. Apoi lampa de pe pinul 13 clipește o dată pe secundă, de fiecare dată **100 de milisecunde**,
   toată noaptea.

În noaptea asta bateria e mai mică. Cu `delay`, se golește la mijlocul nopții, și lampa se stinge.
Lasă-l pe Dusty să doarmă cât așteaptă. După **20 de secunde**, trebuie să rămână cel puțin **10
procente** din baterie.

**Rezultat așteptat**

Din afară nu se vede nicio diferență: Dusty parchează, iar lampa clipește. Dar uită-te la baterie.
Ține până dimineața.

```found-in
Cele mai multe cipuri din lume dorm cea mai mare parte a timpului.
- phone: Cipul din telefonul tău trage mii de pui de somn cât citești tu rândul ăsta.
- keyboard: O tastatură fără fir doarme între două taste.
- watch: Un ceas se trezește, mută acul și se culcă la loc.
```
