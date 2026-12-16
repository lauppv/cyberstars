#include <avr/sleep.h>
ISR(PCINT0_vect) {
}
void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}
void loop() {
  sleep_mode();
  Serial.println("I am fine");
  digitalWrite(13, HIGH);
  delay(100);
  digitalWrite(13, LOW);
}
