```cpp
#include <Wire.h>

#define GYRO 0x42

uint8_t readRegister(uint8_t number) {
  Wire.beginTransmission(GYRO);
  Wire.write(number);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 1);
  return Wire.read();
}

void setup() {
  Wire.begin();
  Serial.begin(9600);
  Serial.print("Gyro: ");
  Serial.println(readRegister(0), HEX);
}

void loop() {
}
```
