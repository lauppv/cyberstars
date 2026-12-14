// Pings the distance sensor every 60 ms and prints the centimetres, as a
// lesson's sketch would, with the core's own pulseIn
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  pinMode(9, OUTPUT);
  pinMode(10, INPUT);
}

void loop() {
  digitalWrite(9, LOW);
  delayMicroseconds(2);
  digitalWrite(9, HIGH);
  delayMicroseconds(10);
  digitalWrite(9, LOW);
  long us = pulseIn(10, HIGH);
  Serial.println(us / 58);
  delay(60);
}
