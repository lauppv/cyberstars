// The LED shows what the world drives on pin 12
#include <Arduino.h>

void setup() {
  pinMode(12, INPUT);
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, digitalRead(12));
}
