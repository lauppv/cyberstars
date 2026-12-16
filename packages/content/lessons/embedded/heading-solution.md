```cpp
#include <Wire.h>

#define GYRO 0x42
#define TURN_ON 8    // degrees it turns on after the motors are off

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

void updateHeading() {
  unsigned long now = millis();
  heading = heading + turnRate() * (now - last) / 1000.0;
  last = now;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  Serial.begin(9600);

  last = millis();
  drive(100, -100);
  while (heading < 90 - TURN_ON) {
    updateHeading();
  }
  drive(0, 0);

  unsigned long stopped = millis();
  while (millis() - stopped < 1000) {
    updateHeading();
  }
  Serial.println(heading);
}

void loop() {
}
```
