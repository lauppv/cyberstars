#include <avr/sleep.h>

#define BUTTON 12

ISR(PCINT0_vect) {
}

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);

  PCMSK0 |= (1 << PCINT4);
  PCICR = 1;
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}

void loop() {
  sleep_mode();

  if (digitalRead(BUTTON) == LOW) {
    Serial.println("I am awake");
    Serial.flush();
    delay(500);
  }
}
