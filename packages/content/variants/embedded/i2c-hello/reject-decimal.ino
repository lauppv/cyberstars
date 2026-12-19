#include <Wire.h>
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

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  Serial.begin(9600);
  Wire.begin();
  Wire.beginTransmission(0x42);
  Wire.write((byte)0);
  Wire.endTransmission();
  Wire.requestFrom(0x42, 1);
  byte id = Wire.read();
  Serial.print("Gyro: ");
  Serial.println(id);
  if (id == 0x52) drive(200, 200);
}

void loop() {
}
