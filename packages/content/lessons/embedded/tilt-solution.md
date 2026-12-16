```cpp
#include <Wire.h>

#define GYRO 0x42
#define LIMIT 150    // in tenths of a degree

bool stopped = false;

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

int readNumber() {
  uint8_t high = Wire.read();
  uint8_t low = Wire.read();
  return (high << 8) | low;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  drive(100, 100);
}

void loop() {
  Wire.beginTransmission(GYRO);
  Wire.write(0x07);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 4);
  int pitch = readNumber();
  int roll = readNumber();

  if (abs(pitch) > LIMIT || abs(roll) > LIMIT) {
    drive(0, 0);
  }
  delay(50);
}
```
