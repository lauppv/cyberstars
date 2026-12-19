```cpp
#include <Wire.h>

#define GYRO 0x42
#define NAME_TAG 0x52
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void drive(int left, int right) {
  digitalWrite(LEFT_DIR, left > 0);
  digitalWrite(RIGHT_DIR, right > 0);
  analogWrite(LEFT_SPEED, constrain(abs(left), 0, 255));
  analogWrite(RIGHT_SPEED, constrain(abs(right), 0, 255));
}

uint8_t readRegister(uint8_t number) {
  Wire.beginTransmission(GYRO);
  Wire.write(number);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 1);
  return Wire.read();
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  Wire.begin();
  Serial.begin(9600);

  uint8_t name = readRegister(0);
  Serial.print("Gyro: ");
  Serial.println(name, HEX);
  if (name == NAME_TAG) {
    drive(200, 200);
  }
}

void loop() {
}
```
