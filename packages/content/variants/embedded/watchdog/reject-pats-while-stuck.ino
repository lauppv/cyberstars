#include <avr/wdt.h>

void setup() {
  Serial.begin(9600);
  Serial.println("Start");
  wdt_enable(WDTO_2S);
}

void loop() {
  Serial.println("What time is it?");
  while (Serial.available() == 0) {
    wdt_reset();
  }

  while (Serial.available() > 0) {
    Serial.read();
    delay(5);
  }
  Serial.println("Thanks");
  delay(1000);
  wdt_reset();
}
