```cpp
#include <avr/sleep.h>
#include <Wire.h>

#define GYRO 0x42
#define LEFT_WHEEL 2

volatile int pulses = 0;
float heading = 0;
float drift = 0;
unsigned long last = 0;

void count() {
  pulses++;
}
#define TRIG 9
#define ECHO 10
#define LINE_SENSOR A3
#define EDGE 512

enum State { WAIT, CROSS, FOLLOW, ARRIVED };
State state = WAIT;
unsigned long looked = 0;

void drive(int left, int right) {
  digitalWrite(4, left > 0);
  digitalWrite(7, right > 0);
  analogWrite(5, constrain(abs(left), 0, 255));
  analogWrite(6, constrain(abs(right), 0, 255));
}

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long time = pulseIn(ECHO, HIGH, 12000);
  if (time == 0) {
    return 400;    // no echo: nothing near
  }
  return time / 58;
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

bool seesRoad() {
  return analogRead(LINE_SENSOR) > EDGE;
}

void waitForBase() {
  updateHeading();
  if (Serial.read() == 'G') {
    state = CROSS;
  }
}

void hold(int goal, int power) {
  updateHeading();
  float steering = (goal - heading) * 5;
  drive(power + steering, power - steering);
}

void turnTo(int goal) {
  while (abs(goal - heading) > 3) {
    updateHeading();
    int power = constrain((goal - heading) * 4, -180, 180);
    drive(power, -power);
    delay(10);
  }
  drive(0, 0);
}

void goAround() {
  turnTo(90);
  pulses = 0;
  while (pulses < 28) {
    hold(90, 150);
    delay(10);
  }
  turnTo(0);
}

void cross() {
  if (distance() < 60) {
    goAround();
  }
  hold(0, 170);
  if (seesRoad()) {
    turnTo(90);
    state = FOLLOW;
  }
}

void follow() {
  int error = analogRead(LINE_SENSOR) - EDGE;
  float steering = error * 0.25;
  float power = 130 - abs(error) * 0.25;
  drive(power + steering, power - steering);

  if (millis() - looked >= 100) {
    looked = millis();
    if (distance() < 50) {
      drive(0, 0);
      Serial.println("Arrived");
      Serial.flush();
      state = ARRIVED;
    }
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LEFT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
  Serial.begin(9600);
  Wire.begin();
  measureDrift();
  last = millis();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}

void loop() {
  switch (state) {
    case WAIT:
      waitForBase();
      break;
    case CROSS:
      cross();
      break;
    case FOLLOW:
      follow();
      break;
    case ARRIVED:
      sleep_mode();
      break;
  }
}
```
