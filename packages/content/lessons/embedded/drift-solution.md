```cpp
#include <Wire.h>

#define GYRO 0x42
#define TURN_ON 8    // degrees it turns on after the motors are off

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

void measureDrift() {
  float sum = 0;
  for (int i = 0; i < 100; i++) {
    sum = sum + turnRate();
    delay(10);
  }
  drift = sum / 100;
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

  measureDrift();
  last = millis();
  while (millis() < 8000) {
    updateHeading();
  }

  drive(100, -100);
  while (heading < 90 - TURN_ON) {
    updateHeading();
  }
  drive(0, 0);
}

void loop() {
}
```
