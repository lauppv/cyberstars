// The worst a report meets: for its first 3 seconds two pins toggled at random
// gaps, 8 (a wire that comes in) and 11 (one the chip drives), and random
// bytes on serial as fast as they go, which fills every cap;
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
  pinMode(11, OUTPUT);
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
  digitalWrite(11, HIGH);
  delayMicroseconds(random(2, 60));
  digitalWrite(8, LOW);
  digitalWrite(11, LOW);
  delayMicroseconds(random(2, 60));
  for (int i = 0; i < 16; i++) Serial.write((byte)random(256));
}
