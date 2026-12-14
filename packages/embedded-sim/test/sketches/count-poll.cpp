// The same drive as count-isr, but counting the left wheel's pulses by
// polling pin 2 in loop with a delay, which misses some
#include <Arduino.h>

unsigned int left = 0;
int last = LOW;
bool done = false;

void setup() {
  Serial.begin(115200);
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(2, INPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 255);
  analogWrite(6, 255);
}

void loop() {
  if (done) return;
  int now = digitalRead(2);
  if (now == HIGH && last == LOW) left++;
  last = now;
  if (millis() >= 3000) {
    analogWrite(5, 0);
    analogWrite(6, 0);
  }
  if (millis() >= 4000) {
    Serial.println(left);
    done = true;
  }
  delay(30);
}
