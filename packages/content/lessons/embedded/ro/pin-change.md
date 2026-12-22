```message
Omar: Butonul e oprirea mea de urgență. Când îl apăs, roțile trebuie să se oprească ACUM. Nu când termină Dusty de măsurat ceva.
```

Știi ce e de făcut: butonul are nevoie de o sonerie, la fel ca roțile. O întrerupere merge
chiar și în mijlocul unei treburi lungi.

Dar `attachInterrupt` știe doar de pinii 2 și 3, iar acolo stau deja roțile. Butonul e pe
pinul 12. Trebuie să muți firele? Pe Marte e greu.

### O sonerie pentru fiecare pin

Cipul mai are un fel de sonerie, iar pe aceasta o poate suna **orice** pin. Se numește
**întrerupere la schimbarea pinului** (pin change interrupt). Nu există o funcție comodă
pentru ea. Trebuie s-o pornești chiar tu, din registre. După lecția trecută, asta n-o să te
sperie.

Sunt două comutatoare:

- `PCICR` pornește soneria unui port întreg. Pentru portul B e bitul `PCIE0`.
- `PCMSK0` spune ce pini ai portului B au voie s-o sune. Fiecare pin are acolo bitul lui.
  Pentru pinul 12 e `PCINT4`.

Nu trebuie să ții minte numele acestea. Nimeni nu le ține minte. Sunt în fișa tehnică a
cipului, iar oamenii le caută de fiecare dată.

Și unde e funcția ta? Are un nume fix, ca s-o găsească cipul:

```cpp
ISR(PCINT0_vect) {
  // cineva de pe portul B a sunat
}
```

`ISR` vine de la „interrupt service routine”, adică funcția care răspunde la sonerie.

### Soneria nu spune cine e

Soneria aceasta e mai simplă decât cealaltă. Sună ori de câte ori se schimbă unul dintre
pinii aleși, în sus sau în jos. Nu-ți spune ce s-a întâmplat. Așa că primul lucru din
funcție e să te uiți: butonul e apăsat sau tocmai a fost lăsat?

Aici soneria e la bara de protecție. Bara e pe pinul 8, deci bitul ei e `PCINT0`:

```cpp run bumper motors rock=1.2
#define BARA 8
#define LED 13

volatile bool atins = false;

ISR(PCINT0_vect) {
  if (digitalRead(BARA) == LOW) {
    atins = true;
  }
}

void setup() {
  Serial.begin(9600);
  pinMode(BARA, INPUT_PULLUP);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT0);

  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 60);
  analogWrite(6, 60);
}

void loop() {
  delay(2000);
  Serial.println(atins ? "Am atins o stanca" : "Inca nimic");
}
```

Chiar dacă atingerea e scurtă și `loop()` doarme, nu se pierde. Funcția a notat-o.

### Ce are voie să facă?

Fă-o scurtă, ca întotdeauna. Dar o oprire de urgență e un motiv bun să faci treaba chiar
acolo. Să oprești doi pini durează câteva microsecunde.

---

## Misiune: Oprire de urgență

Dusty merge, iar între timp face o treabă lungă, de trei secunde. Când cineva apasă butonul,
roțile trebuie să se oprească **imediat**, chiar și în mijlocul treburii. După aceea rămân
oprite.

Mersul și treaba lungă sunt deja în program. Lasă-le așa cum sunt.

**Rezultat așteptat**

Apeși în orice clipă și Dusty se oprește într-o sutime de secundă.

```found-in
O oprire de urgență nu trebuie să stea niciodată la coadă.
- factory: Butonul roșu de pe o mașină din fabrică merge direct la motoare.
- train: Frâna de urgență nu întreabă calculatorul dacă are timp.
- drill: Când lași butonul unei bormașini, se oprește imediat.
```
