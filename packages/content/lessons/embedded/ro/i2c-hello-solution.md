```cpp
#include <Wire.h>

#define GYRO 0x42
#define ETICHETA_NUME 0x52
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

uint8_t citesteRegistru(uint8_t numar) {
  Wire.beginTransmission(GYRO);
  Wire.write(numar);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 1);
  return Wire.read();
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  Wire.begin();
  Serial.begin(9600);

  uint8_t nume = citesteRegistru(0);
  Serial.print("Giroscop: ");
  Serial.println(nume, HEX);
  if (nume == ETICHETA_NUME) {
    mergi(200, 200);
  }
}

void loop() {
}
```
