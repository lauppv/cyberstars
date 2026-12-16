#include <avr/sleep.h>
#include <avr/wdt.h>
ISR(WDT_vect) {
}

void sleepOneSecond() {
  noInterrupts();
  wdt_reset();
  WDTCSR = (1 << WDCE) | (1 << WDE);
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);
  interrupts();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  sleepOneSecond();
  if (millis() / 1000 % 5 == 0) Serial.println(millis() / 1000);
  digitalWrite(13, HIGH);
  delay(20);
  digitalWrite(13, LOW);
}
