#include <avr/sleep.h>
volatile bool bell = false;
ISR(PCINT0_vect) {
  bell = !(PINB & (1 << 4));
}
void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  PCMSK0 = 1 << 4;
  PCICR = 1;
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}
void loop() {
  if (bell) {
    bell = false;
    digitalWrite(13, HIGH);
    Serial.println("I am fine");
    Serial.flush();
    delay(490);
    digitalWrite(13, LOW);
  }
  sleep_mode();
}
