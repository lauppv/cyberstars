// Reads lines from base a character at a time and answers each whole line
#include <Arduino.h>

String line;

void setup() { Serial.begin(9600); }

void loop() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n') {
      Serial.print("got ");
      Serial.println(line);
      line = "";
    } else {
      line += c;
    }
  }
}
