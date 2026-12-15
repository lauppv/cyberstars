// Reads what has come as soon as a byte is there, 2 ms later, and prints how
// many characters it found: too early for a whole line at 9600 baud
#include <Arduino.h>

void setup() { Serial.begin(9600); }

void loop() {
  if (Serial.available()) {
    delay(2);
    int count = 0;
    while (Serial.available()) {
      Serial.read();
      count++;
    }
    Serial.println(count);
  }
}
