#include <Wire.h>

void setup() {
  for (int pin = 4; pin <= 7; pin++) pinMode(pin, OUTPUT);
  Wire.begin();
  Serial.begin(9600);
  digitalWrite(4, HIGH);
  analogWrite(5, 100);
  analogWrite(6, 100);
}

void loop() {
  Wire.beginTransmission(0x42);
  Wire.write(1);
  Wire.endTransmission();
  Wire.requestFrom(0x42, 2);
  uint8_t low = Wire.read();
  uint8_t high = Wire.read();
  int v = (high << 8) | low;
  Serial.println(v / 10.0, 1);
  delay(500);
}
