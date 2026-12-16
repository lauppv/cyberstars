```cpp
#include <Wire.h>

#define GYRO 0x42
#define LINE_SENSOR A3
#define EDGE 512

enum State { CROSS, FOLLOW };
State state = CROSS;

float heading = 0;
float drift = 0;
unsigned long last = 0;
float sum = 0;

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

void holdHeading() {
  updateHeading();
  float error = 0 - heading;
  sum = constrain(sum + error * 0.02, -30, 30);
  float steering = error * 4 + sum * 2;
  drive(100 + steering, 100 - steering);
  delay(20);
}

void followLine() {
  int error = analogRead(LINE_SENSOR) - EDGE;
  float steering = error * 0.2;
  float power = 130 - abs(error) * 0.2;
  drive(power + steering, power - steering);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  measureDrift();
  last = millis();
}

void loop() {
  switch (state) {
    case CROSS:
      holdHeading();
      if (analogRead(LINE_SENSOR) > EDGE) {
        state = FOLLOW;
      }
      break;
    case FOLLOW:
      followLine();
      break;
  }
}
```
