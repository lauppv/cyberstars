// Never leaves setup, with the interrupts off: no output, no pin, ever
#include <Arduino.h>

void setup() {
  cli();
  while (true) {
  }
}

void loop() {}
