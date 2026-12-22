```cpp
#include <Wire.h>

#define GYRO 0x42

unsigned long ultima = 0;

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

float vitezaRotire() {
  Wire.beginTransmission(GYRO);
  Wire.write(0x01);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 2);
  uint8_t sus = Wire.read();
  uint8_t jos = Wire.read();
  int16_t zecimi = (sus << 8) | jos;
  return zecimi / 10.0;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  Serial.begin(9600);
  mergi(100, -100);
}

void loop() {
  if (millis() >= 2000) {
    mergi(-100, 100);
  }
  if (millis() - ultima >= 500) {
    ultima = ultima + 500;
    Serial.println(vitezaRotire());
  }
}
```
