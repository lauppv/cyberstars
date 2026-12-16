#include <Wire.h>

void setup() {
  Serial.begin(9600);
  Wire.begin();
  Wire.beginTransmission(0x42);
  Wire.write((byte)0);
  Wire.endTransmission();
  Wire.requestFrom(0x42, 1);
  byte id = Wire.read();
  Serial.println("Gyro: " + String(id, HEX));
}

void loop() {
}
