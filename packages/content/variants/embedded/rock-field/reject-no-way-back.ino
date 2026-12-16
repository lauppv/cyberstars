#include <Wire.h>

#define GYRO 0x42
#define LEFT_WHEEL 2

volatile int pulses = 0;
float heading = 0;
float drift = 0;
unsigned long last = 0;

void count() {
  pulses++;
}
#define TRIG 9
#define ECHO 10
void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}
long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long time = pulseIn(ECHO, HIGH, 12000);
  if (time == 0) {
    return 400;    // no echo: nothing near
  }
  return time / 58;
}
void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
}
void loop() {
  if (distance() < 70) drive(130, -130);
  else drive(170, 170);
  delay(40);
}
