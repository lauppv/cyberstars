```cpp
#include <Wire.h>

#define GYRO 0x42
#define BUTON 12
#define TINTA 40
#define TARIE 3
#define RABDARE 1

float directia = 0;
float deriva = 0;
unsigned long ultima = 0;
float suma = 0;
bool pornit = false;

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
  pinMode(BUTON, INPUT_PULLUP);
  Wire.begin();
  masoaraDeriva();
  ultima = millis();
}

void loop() {
  if (digitalRead(BUTON) == LOW) {
    pornit = true;
  }

  actualizeazaDirectia();
  float eroare = TINTA - directia;
  suma = constrain(suma + eroare * 0.02, -10, 10);
  float virare = eroare * TARIE + suma * RABDARE;

  if (pornit) {
    mergi(virare, -virare);
  }
  delay(20);
}
```
