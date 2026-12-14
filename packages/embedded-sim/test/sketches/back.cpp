// Both sides backwards at duty 128/255 for a second, then stop
#include <Arduino.h>

void setup() {
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, LOW);
  digitalWrite(7, LOW);
  analogWrite(5, 128);
  analogWrite(6, 128);
  delay(1000);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {}
