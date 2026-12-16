```cpp
#include <Wire.h>

#define GYRO 0x42
#define BUTTON 12
#define GOAL 40
#define STRENGTH 3
#define PATIENCE 1

float heading = 0;
float drift = 0;
unsigned long last = 0;
float sum = 0;
bool started = false;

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
  pinMode(BUTTON, INPUT_PULLUP);
  Wire.begin();
  measureDrift();
  last = millis();
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    started = true;
  }

  updateHeading();
  float error = GOAL - heading;
  sum = constrain(sum + error * 0.02, -10, 10);
  float steering = error * STRENGTH + sum * PATIENCE;

  if (started) {
    drive(steering, -steering);
  }
  delay(20);
}
```
