```cpp
#include <avr/sleep.h>

#define LED 13
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

void atipeste(unsigned long ms) {
  unsigned long inceput = millis();
  while (millis() - inceput < ms) {
    sleep_mode();
  }
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
  set_sleep_mode(SLEEP_MODE_IDLE);

  mergi(200, 200);
  atipeste(1000);
  mergi(0, 0);
}

void loop() {
  digitalWrite(LED, HIGH);
  atipeste(100);
  digitalWrite(LED, LOW);
  atipeste(900);
}
```
