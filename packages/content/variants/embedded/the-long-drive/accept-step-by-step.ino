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
void face(int goal, int power, unsigned long ms) {
  unsigned long start = millis();
  do {
    updateHeading();
    int s = constrain((goal - heading) * 5, -170, 170);
    drive(power + s, power - s);
    delay(5);
  } while (millis() - start < ms);
}
void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  Serial.begin(9600);
  Wire.begin();
  measureDrift();
  while (Serial.read() != 'O') {
  }
  last = millis();
  while (analogRead(A3) < 512) {
    if (distance() < 60) {
      face(90, 0, 900);
      face(90, 150, 2300);
      face(0, 0, 900);
    }
    face(0, 150, 5);
  }
  face(90, 0, 1000);
  unsigned long t = millis();
  while (true) {
    int e = analogRead(A3) - 512;
    int p = abs(e) > 200 ? 50 : 130;
    drive(p + e / 4, p - e / 4);
    if (millis() - t > 80) {
      t = millis();
      if (distance() < 45) break;
    }
  }
  drive(0, 0);
  Serial.println("Arrived");
}
void loop() {
}
