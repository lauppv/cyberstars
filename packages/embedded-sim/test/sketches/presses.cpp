// Counts the times pin 12 goes low, with no debouncing: each bounce of the
// button counts as a press
#include <Arduino.h>

int last = HIGH;
int count = 0;

void setup() {
  Serial.begin(115200);
  pinMode(12, INPUT_PULLUP);
}

void loop() {
  int now = digitalRead(12);
  if (now != last) {
    if (now == LOW) {
      count++;
      Serial.println(count);
    }
    last = now;
  }
}
