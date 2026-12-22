```cpp
#include <Wire.h>

#define GYRO 0x42
#define LIMITA 150    // in zecimi de grad

bool oprit = false;

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

int citesteNumar() {
  uint8_t sus = Wire.read();
  uint8_t jos = Wire.read();
  return (sus << 8) | jos;
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  Wire.begin();
  mergi(100, 100);
}

void loop() {
  Wire.beginTransmission(GYRO);
  Wire.write(0x07);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 4);
  int tangaj = citesteNumar();
  int ruliu = citesteNumar();

  if (abs(tangaj) > LIMITA || abs(ruliu) > LIMITA) {
    mergi(0, 0);
  }
  delay(50);
}
```
