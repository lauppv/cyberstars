// Follows the left edge of the line on A3: over the line it turns left, over
// bare ground right, by as much as the reading is off the edge's middle
#include <Arduino.h>

const int BASE = 160;

void setup() {
  Serial.begin(115200);
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  int error = analogRead(A3) - 512;
  int turn = error / 5;
  analogWrite(5, constrain(BASE + turn, 0, 255));
  analogWrite(6, constrain(BASE - turn, 0, 255));
  delay(5);
}
