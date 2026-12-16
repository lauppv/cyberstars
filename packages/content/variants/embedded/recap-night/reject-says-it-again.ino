#include <avr/sleep.h>
#include <avr/wdt.h>
int n = 0;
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
  n++;
  if (analogRead(A0) > 512) {
    digitalWrite(13, HIGH);
    Serial.println("Good morning");
  } else if (n % 5 == 0) {
    Serial.println(analogRead(A1) * 500.0 / 1023 - 50, 0);
  }
  Serial.flush();
}
