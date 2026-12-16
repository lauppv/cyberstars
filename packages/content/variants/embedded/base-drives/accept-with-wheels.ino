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
String s;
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
void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), count, RISING);
  Serial.begin(9600);
  Wire.begin();
  measureDrift();
  last = millis();
}
void loop() {
  if (!Serial.available()) return;
  char c = Serial.read();
  if (c != '\n') {
    s += c;
    return;
  }
  int n = s.substring(s.indexOf(' ') + 1).toInt();
  bool blocked = false;
  if (s.startsWith("TURN ") && n && abs(n) <= 180) {
    heading = 0;
    last = millis();
    while (abs(heading) < abs(n) - 5) {
      drive(n > 0 ? 80 : -80, n > 0 ? -80 : 80);
      updateHeading();
    }
    drive(0, 0);
    delay(400);
    Serial.println("OK");
  } else if (s.startsWith("DRIVE ") && n > 0 && n <= 300) {
    pulses = 0;
    drive(100, 100);
    while (pulses < n / 4.08 - 1 && !blocked) blocked = distance() < 40;
    drive(0, 0);
    delay(400);
    Serial.println(blocked ? "BLOCKED" : "OK");
  } else {
    Serial.println("ERROR");
  }
  s = "";
}
