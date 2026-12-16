```cpp
#include <avr/sleep.h>
#include <avr/wdt.h>

int night = 0;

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
  Serial.begin(9600);
}

void loop() {
  night++;
  Serial.print("Night ");
  Serial.print(night);
  Serial.println(": all is well");
  Serial.flush();
  sleepOneSecond();
}
```
