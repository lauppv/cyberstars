// Forward, the left side at 80/255 and the right at 200/255, telling base each speed
#include <Arduino.h>

void setup() {
  Serial.begin(9600);
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 80);
  analogWrite(6, 200);
  Serial.println("L80 R200");
}

void loop() {}
