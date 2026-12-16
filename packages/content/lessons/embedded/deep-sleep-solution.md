```cpp
#include <avr/sleep.h>
#include <avr/wdt.h>

#define LED 13

int slept = 0;

ISR(WDT_vect) {
}

void sleepOneSecond() {
  noInterrupts();
  wdt_reset();
  WDTCSR = (1 << WDCE) | (1 << WDE);
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);
  interrupts();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  sleepOneSecond();
  slept++;
  if (slept % 5 == 0) {
    Serial.println(slept);
  }
  digitalWrite(LED, HIGH);
  delay(20);
  digitalWrite(LED, LOW);
}
```
