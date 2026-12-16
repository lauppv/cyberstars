// Blinks the LED without pinMode: pin 13 stays an input, and only its pull-up
// goes on and off. Pin 4's pull-up goes on too, which the motor reads as high
#include <Arduino.h>

void setup() {
  digitalWrite(4, HIGH);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(100);
  digitalWrite(13, LOW);
  delay(100);
}
