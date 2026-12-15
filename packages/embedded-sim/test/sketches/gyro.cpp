// Talks to the gyroscope over I2C: an address nobody has, WHO_AM_I, the
// roll where it stands, then the turn rate while it turns right
#include <Arduino.h>
#include <Wire.h>

const byte GYRO = 0x42;

int readWord(byte reg) {
  Wire.beginTransmission(GYRO);
  Wire.write(reg);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, (byte)2);
  int value = Wire.read() << 8;
  value |= Wire.read();
  return value;
}

void setup() {
  Serial.begin(115200);
  Wire.begin();
  Wire.beginTransmission(0x43);
  Serial.println(Wire.endTransmission());
  Wire.beginTransmission(GYRO);
  Wire.write(0);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, (byte)1);
  Serial.println(Wire.read(), HEX);
  Serial.println(readWord(9));
  pinMode(4, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 51);
  analogWrite(6, 153);
  delay(2000);
  Serial.println(readWord(1));
}

void loop() {}
