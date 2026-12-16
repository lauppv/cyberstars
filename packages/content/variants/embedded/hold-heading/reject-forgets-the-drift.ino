#include <Wire.h>

#define GYRO 0x42
float heading = 0;
float drift = 0;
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
void updateHeading() {
  unsigned long now = millis();
  heading = heading + (turnRate() - drift) * (now - last) / 1000.0;
  last = now;
}
void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  last = millis();
}
void loop() {
  updateHeading();
  float steering = -heading * 5;
  drive(100 + steering, 100 - steering);
  delay(20);
}
