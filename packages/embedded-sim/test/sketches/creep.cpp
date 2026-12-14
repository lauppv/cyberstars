// Creeps forward with its bumper's pull-up on, slow enough for the bumper;
// when the bumper presses, says so and backs off for half a second
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(8, INPUT_PULLUP);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 70);
  analogWrite(6, 70);
}

void loop() {
  if (digitalRead(8) == LOW) {
    Serial.println("bump");
    digitalWrite(4, LOW);
    digitalWrite(7, LOW);
    delay(500);
    analogWrite(5, 0);
    analogWrite(6, 0);
    while (true) {}
  }
}
