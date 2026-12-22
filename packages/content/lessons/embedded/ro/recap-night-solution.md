```cpp
#include <avr/sleep.h>
#include <avr/wdt.h>

#define LUMINA A0
#define CALDURA A1
#define BARA 8
#define LED 13
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

int dormit = 0;
bool dimineata = false;

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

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

int temperatura() {
  float volti = analogRead(CALDURA) * 5.0 / 1023;
  return round((volti - 0.5) * 100);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(BARA, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);

  mergi(70, 70);
  while (digitalRead(BARA) == HIGH) {
  }
  mergi(0, 0);
}

void loop() {
  dormiOSecunda();
  if (dimineata) {
    return;
  }

  dormit++;
  if (analogRead(LUMINA) > 512) {
    dimineata = true;
    digitalWrite(LED, HIGH);
    Serial.println("Buna dimineata");
    Serial.flush();
    return;
  }

  if (dormit % 5 == 0) {
    Serial.println(temperatura());
    Serial.flush();
  }
}
```
