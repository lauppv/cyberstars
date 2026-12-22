```cpp
#include <Wire.h>

#define GYRO 0x42
#define MAI_ROTESTE 8    // cate grade se mai roteste dupa ce se opresc motoarele

float directia = 0;
float deriva = 0;
unsigned long ultima = 0;

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

float vitezaRotire() {
  Wire.beginTransmission(GYRO);
  Wire.write(0x01);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 2);
  uint8_t sus = Wire.read();
  uint8_t jos = Wire.read();
  int zecimi = (sus << 8) | jos;
  return zecimi / 10.0;
}

void masoaraDeriva() {
  float suma = 0;
  for (int i = 0; i < 100; i++) {
    suma = suma + vitezaRotire();
    delay(10);
  }
  deriva = suma / 100;
}

void actualizeazaDirectia() {
  unsigned long acum = millis();
  directia = directia + (vitezaRotire() - deriva) * (acum - ultima) / 1000.0;
  ultima = acum;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();

  masoaraDeriva();
  ultima = millis();
  while (millis() < 8000) {
    actualizeazaDirectia();
  }

  mergi(100, -100);
  while (directia < 90 - MAI_ROTESTE) {
    actualizeazaDirectia();
  }
  mergi(0, 0);
}

void loop() {
}
```
