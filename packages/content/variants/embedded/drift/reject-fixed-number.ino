#include <Wire.h>

#define GYRO 0x42
float heading = 0;
unsigned long last = 0;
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
  delay(8000);
  drive(100, -100);
  last = millis();
  while (heading < 82) {
    unsigned long now = millis();
    heading += (turnRate() - 5) * (now - last) / 1000.0;
    last = now;
  }
  drive(0, 0);
}
void loop() {
}
