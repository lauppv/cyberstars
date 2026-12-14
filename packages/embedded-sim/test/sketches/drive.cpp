// Both sides forward at duty 200/255, the LED blinking every 250 ms
#include <Arduino.h>

void setup() {
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(13, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 200);
  analogWrite(6, 200);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(250);
  digitalWrite(13, LOW);
  delay(250);
}
