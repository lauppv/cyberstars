```cpp
#include <Wire.h>

#define GYRO 0x42
#define SENZOR_LINIE A3
#define MARGINE 512

enum Stare { TRAVERSEAZA, URMEAZA };
Stare stare = TRAVERSEAZA;

float directia = 0;
float deriva = 0;
unsigned long ultima = 0;
float suma = 0;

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

void tineDirectia() {
  actualizeazaDirectia();
  float eroare = 0 - directia;
  suma = constrain(suma + eroare * 0.02, -30, 30);
  float virare = eroare * 4 + suma * 2;
  mergi(100 + virare, 100 - virare);
  delay(20);
}

void urmeazaLinia() {
  int eroare = analogRead(SENZOR_LINIE) - MARGINE;
  float virare = eroare * 0.2;
  float putere = 130 - abs(eroare) * 0.2;
  mergi(putere + virare, putere - virare);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  masoaraDeriva();
  ultima = millis();
}

void loop() {
  switch (stare) {
    case TRAVERSEAZA:
      tineDirectia();
      if (analogRead(SENZOR_LINIE) > MARGINE) {
        stare = URMEAZA;
      }
      break;
    case URMEAZA:
      urmeazaLinia();
      break;
  }
}
```
