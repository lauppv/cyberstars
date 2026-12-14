// The worst a report meets: for its first 3 seconds a pin toggled at random
// gaps and random bytes on serial as fast as they go, which fills both caps;
// all along the rover driving in circles, a point of its path every step.
// After that the chip sleeps between interrupts, so the test's 30 seconds run
// quickly.
#include <Arduino.h>
#include <avr/sleep.h>

void setup() {
  Serial.begin(115200);
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(8, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 250);
  set_sleep_mode(SLEEP_MODE_IDLE);
}

void loop() {
  if (millis() > 3000) {
    sleep_mode();
    return;
  }
  digitalWrite(8, HIGH);
  delayMicroseconds(random(2, 60));
  digitalWrite(8, LOW);
  delayMicroseconds(random(2, 60));
  for (int i = 0; i < 16; i++) Serial.write((byte)random(256));
}
