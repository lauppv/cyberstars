#include <Wire.h>

#define GYRO 0x42
void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}
float turnRate() {
  Wire.beginTransmission(GYRO);
  Wire.write(0x01);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 2);
  uint8_t high = Wire.read();
  uint8_t low = Wire.read();
  int tenths = (high << 8) | low;
  return tenths / 10.0;
}
void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  Serial.begin(9600);
  float h = 0;
  unsigned long t = micros();
  while (millis() < 7000) {
    unsigned long n = micros();
    h += turnRate() * (n - t) / 1e6;
    t = n;
    if (h < 88) drive(50, -50); else drive(0, 0);
  }
  drive(0, 0);
  Serial.println(h, 1);
}
void loop() {
}
