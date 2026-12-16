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
volatile bool rang = false;
ISR(PCINT0_vect) {
  rang = true;
}
int n = 0;
void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  PCICR = 1;
  PCMSK0 = 16;
}
void loop() {
  static bool down = false;
  sleepOneSecond();
  float t = analogRead(A1) * 500.0 / 1023 - 50;
  if (t < -30) digitalWrite(13, HIGH);
  else if (t > -25) digitalWrite(13, LOW);
  if (rang) {
    delay(15);
    rang = false;
    bool now = !digitalRead(12);
    if (now && !down) {
      Serial.println("Visit " + String(++n) + ": " + String(t, 0));
      Serial.flush();
    }
    down = now;
  }
}
