```cpp
#include <avr/sleep.h>

#define LED 13

void nap(unsigned long ms) {
  unsigned long start = millis();
  while (millis() - start < ms) {
    sleep_mode();
  }
}

void setup() {
  pinMode(LED, OUTPUT);
  set_sleep_mode(SLEEP_MODE_IDLE);
}

void loop() {
  digitalWrite(LED, HIGH);
  nap(100);
  digitalWrite(LED, LOW);
  nap(900);
}
```
