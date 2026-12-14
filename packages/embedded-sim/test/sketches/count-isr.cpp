// Drives at full speed for 3 seconds, counting each side's wheel pulses with
// an interrupt, then stops and prints the two counts
#include <Arduino.h>

volatile unsigned int left = 0;
volatile unsigned int right = 0;

void countLeft() { left++; }
void countRight() { right++; }

void setup() {
  Serial.begin(115200);
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  attachInterrupt(digitalPinToInterrupt(2), countLeft, RISING);
  attachInterrupt(digitalPinToInterrupt(3), countRight, RISING);
  analogWrite(5, 255);
  analogWrite(6, 255);
  delay(3000);
  analogWrite(5, 0);
  analogWrite(6, 0);
  delay(1000);
  Serial.print(left);
  Serial.print(' ');
  Serial.println(right);
}

void loop() {}
