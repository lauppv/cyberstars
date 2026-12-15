// The deep-sleep sketch's work with delay in place of sleep: the LED toggles
// and serial counts every 1.024 s, the chip awake all along
#include <Arduino.h>

int wakes = 0;

void setup() {
  Serial.begin(9600);
  pinMode(13, OUTPUT);
}

void loop() {
  delay(1024);
  digitalWrite(13, !digitalRead(13));
  Serial.println(++wakes);
}
