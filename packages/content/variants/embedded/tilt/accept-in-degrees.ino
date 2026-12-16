#include <Wire.h>

float lean(uint8_t reg) {
  Wire.beginTransmission(0x42);
  Wire.write(reg);
  Wire.endTransmission();
  Wire.requestFrom(0x42, 2);
  uint8_t h = Wire.read();
  uint8_t l = Wire.read();
  return (int16_t)((h << 8) | l) / 10.0;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  Wire.begin();
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 100);
  while (fabs(lean(7)) <= 15 && fabs(lean(9)) <= 15) delay(20);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
