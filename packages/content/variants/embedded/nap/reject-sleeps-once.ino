#include <avr/sleep.h>
void setup() {
  pinMode(13, OUTPUT);
}
void loop() {
  digitalWrite(13, HIGH);
  sleep_mode();
  delay(99);
  digitalWrite(13, LOW);
  sleep_mode();
  delay(899);
}
