// The LED shows pin 12 with its pull-up on: high until the world pulls it low
#include <Arduino.h>

void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, digitalRead(12));
}
