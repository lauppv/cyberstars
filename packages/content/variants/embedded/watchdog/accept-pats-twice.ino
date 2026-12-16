#include <avr/wdt.h>

void setup() {
  wdt_enable(WDTO_2S);
  Serial.begin(9600);
  Serial.println("Start");
}

void loop() {
  wdt_reset();
  Serial.println("What time is it?");
  while (Serial.available() == 0) {
  }
  wdt_reset();
  while (Serial.available() > 0) {
    Serial.read();
    delay(5);
  }
  Serial.println("Thanks");
  delay(1000);
}
