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
  for (int n = 1;; n++) {
    sleepOneSecond();
    if (analogRead(A0) > 520) break;
    if (n % 5 == 0) Serial.println(analogRead(A1) * 500.0 / 1023 - 50, 0);
    delay(6);
  }
  digitalWrite(13, HIGH);
  Serial.println("Good morning");
}
void loop() {
  delay(1000);
}
