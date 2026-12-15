// Sleeps in power-down, woken every second by the watchdog's interrupt: the
// LED toggles at each wake, and serial prints the wakes and millis(), which
// stands still while the chip sleeps since its timer stops with the clock
#include <Arduino.h>
#include <avr/interrupt.h>
#include <avr/sleep.h>
#include <avr/wdt.h>

volatile int wakes = 0;

ISR(WDT_vect) { wakes++; }

void setup() {
  Serial.begin(9600);
  pinMode(13, OUTPUT);
  cli();
  wdt_reset();
  WDTCSR = _BV(WDCE) | _BV(WDE);
  WDTCSR = _BV(WDIE) | _BV(WDP2) | _BV(WDP1);
  sei();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}

void loop() {
  Serial.flush();
  sleep_mode();
  digitalWrite(13, !digitalRead(13));
  Serial.print(wakes);
  Serial.print(' ');
  Serial.println(millis());
}
