#include <avr/sleep.h>
#include <avr/wdt.h>
int n = 0;
ISR(PCINT0_vect) {
}
void setup() {
  pinMode(12, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  PCICR = 1;
  PCMSK0 = 16;
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}
void loop() {
  static bool down = false;
  sleep_mode();
  delay(15);
  float t = analogRead(A1) * 500.0 / 1023 - 50;
  if (t < -30) digitalWrite(13, HIGH);
  else if (t > -25) digitalWrite(13, LOW);
  bool now = !digitalRead(12);
  if (now && !down) {
    Serial.println("Visit " + String(++n) + ": " + String(t, 0));
    Serial.flush();
  }
  down = now;
}
