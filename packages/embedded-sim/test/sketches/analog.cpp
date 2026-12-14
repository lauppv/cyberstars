// Prints what analogRead gives on A0, A1 and A2 every 100 ms
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
}

void loop() {
  Serial.print(analogRead(A0));
  Serial.print(' ');
  Serial.print(analogRead(A1));
  Serial.print(' ');
  Serial.println(analogRead(A2));
  delay(100);
}
