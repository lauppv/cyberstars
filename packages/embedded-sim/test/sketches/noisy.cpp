// The worst a report meets: for its first second two pins toggled at uneven
// gaps, 8 (a wire that comes in) and 11 (one the chip drives), and every byte
// there is on serial as fast as it goes, which fills every cap; all along the
// rover driving in circles, a point of its path every step.
// After that the chip sleeps for good: the timer's interrupt is off, so
// nothing wakes it, and the timer still counts, so the motors keep their
// speed. The test's 30 seconds run quickly that way.
#include <Arduino.h>
#include <avr/sleep.h>

// A cheap shuffle of 16 bits: random() would take most of the loop
uint16_t seed = 1;
uint8_t next() {
  seed ^= seed << 7;
  seed ^= seed >> 9;
  seed ^= seed << 8;
  return seed;
}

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
  if (millis() > 1000) {
    TIMSK0 &= ~_BV(TOIE0);
    sleep_mode();
    return;
  }
  for (uint8_t i = 0; i < 4; i++) {
    digitalWrite(8, HIGH);
    digitalWrite(11, HIGH);
    delayMicroseconds(2 + (next() & 63));
    digitalWrite(8, LOW);
    digitalWrite(11, LOW);
    delayMicroseconds(2 + (next() & 63));
  }
  for (uint8_t i = 0; i < 16; i++) Serial.write(next());
}
