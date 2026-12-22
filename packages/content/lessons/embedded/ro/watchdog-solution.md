```cpp
#include <avr/wdt.h>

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

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  mergi(0, 0);
  Serial.begin(9600);
  Serial.println("Start");
  wdt_enable(WDTO_2S);
}

void loop() {
  Serial.println("Liber?");
  while (Serial.available() == 0) {
  }

  while (Serial.available() > 0) {
    Serial.read();
    delay(5);
  }
  mergi(150, 150);
  delay(1000);
  wdt_reset();
}
```
