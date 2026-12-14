// Sleeps between timer interrupts, toggling the LED every 500 ms and counting on serial
#include <Arduino.h>
#include <avr/sleep.h>

unsigned long last = 0;
int count = 0;

void setup() {
  Serial.begin(9600);
  pinMode(13, OUTPUT);
  set_sleep_mode(SLEEP_MODE_IDLE);
}

void loop() {
  sleep_mode();
  if (millis() - last >= 500) {
    last += 500;
    digitalWrite(13, !digitalRead(13));
    Serial.println(++count);
  }
}
