#include <avr/wdt.h>

void setup() {
  Serial.begin(9600);
  Serial.println("Start");
}

void loop() {
  Serial.println("What time is it?");
  while (Serial.available() == 0) {
  }

  while (Serial.available() > 0) {
    Serial.read();
    delay(5);
  }
  Serial.println("Thanks");
  delay(1000);
}
