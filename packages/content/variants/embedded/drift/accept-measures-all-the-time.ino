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
  float s = 0;
  long n = 0;
  while (millis() < 8000) {
    s += turnRate();
    n++;
  }
  s /= n;
  drive(100, -100);
  float h = 0;
  unsigned long t = micros();
  while (h < 82) {
    unsigned long now = micros();
    h += (turnRate() - s) * (now - t) / 1e6;
    t = now;
  }
  drive(0, 0);
}
void loop() {
}
