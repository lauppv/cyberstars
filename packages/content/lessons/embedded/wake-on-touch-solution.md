```cpp
#include <avr/sleep.h>

#define BUTTON 12
#define LED 13

ISR(PCINT0_vect) {
}

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);

  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}

void loop() {
  sleep_mode();

  if (digitalRead(BUTTON) == LOW) {
    Serial.println("I am fine");
    digitalWrite(LED, HIGH);
    delay(500);
    digitalWrite(LED, LOW);
  }
}
```
