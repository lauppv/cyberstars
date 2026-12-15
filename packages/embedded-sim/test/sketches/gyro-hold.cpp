// Holds the heading it starts with on a side slope: half a second standing
// still to learn the gyroscope's drift, then every 10 ms the turn rate added
// up into a heading, and the sides steered against it
#include <Arduino.h>
#include <Wire.h>

const byte GYRO = 0x42;
const int BASE = 180;

int turnRate() {
  Wire.beginTransmission(GYRO);
  Wire.write(1);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, (byte)2);
  int value = Wire.read() << 8;
  value |= Wire.read();
  return value;
}

float drift = 0;
float heading = 0;

void setup() {
  Wire.begin();
  long sum = 0;
  for (int i = 0; i < 50; i++) {
    sum += turnRate();
    delay(10);
  }
  drift = sum / 50.0;
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
}

void loop() {
  // Tenths of °/s over 10 ms
  heading += (turnRate() - drift) / 1000.0;
  int steer = constrain(heading * 25, -75, 75);
  analogWrite(5, BASE + steer);
  analogWrite(6, BASE - steer);
  delay(10);
}
