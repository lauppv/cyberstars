// Prints without Serial.begin: the transmitter is off, so nothing leaves the
// board, and the sketch runs on to light the LED
#include <Arduino.h>

void setup() {
  Serial.println("lost");
  pinMode(13, OUTPUT);
  digitalWrite(13, HIGH);
}

void loop() {}
