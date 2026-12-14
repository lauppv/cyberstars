// The worst a report meets: the rover driving in circles (a point of its path
// every step), a pin toggled at random gaps and random bytes on serial as fast
// as they go, for the size caps
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(8, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 250);
}

void loop() {
  digitalWrite(8, HIGH);
  delayMicroseconds(random(2, 60));
  digitalWrite(8, LOW);
  delayMicroseconds(random(2, 60));
  Serial.write((byte)random(256));
}
