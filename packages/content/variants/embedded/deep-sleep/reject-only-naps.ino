#include <avr/sleep.h>
int n = 0;
void nap(unsigned long ms) {
  unsigned long s = millis();
  while (millis() - s < ms) sleep_mode();
}
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  nap(1000);
  if (++n % 5 == 0) Serial.println(n);
  digitalWrite(13, HIGH);
  nap(20);
  digitalWrite(13, LOW);
}
