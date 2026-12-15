// Toggles pin 11 as fast as the chip can, a few million edges a second: more
// in one frame than the page's scope keeps
#include <Arduino.h>

void setup() {
  pinMode(11, OUTPUT);
  while (true) PINB = _BV(3);
}

void loop() {}
