#include <avr/sleep.h>

#define BUTTON 12
#define LED 13

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {

}
