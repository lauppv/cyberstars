```cpp
#include <Wire.h>

#define GYRO 0x42
#define ROATA_STANGA 2

volatile int pulsuri = 0;
float directia = 0;
float deriva = 0;
unsigned long ultima = 0;

void numara() {
  pulsuri++;
}
#define TRIG 9
#define ECHO 10

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

long distanta() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long timp = pulseIn(ECHO, HIGH, 12000);
  if (timp == 0) {
    return 400;    // fara ecou: nimic aproape
  }
  return timp / 58;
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

void tine(int tinta, int putere) {
  actualizeazaDirectia();
  float virare = (tinta - directia) * 5;
  mergi(putere + virare, putere - virare);
}

void rotesteSpre(int tinta) {
  while (abs(tinta - directia) > 3) {
    actualizeazaDirectia();
    int putere = constrain((tinta - directia) * 4, -180, 180);
    mergi(putere, -putere);
    delay(10);
  }
  mergi(0, 0);
}

void mergiCentimetri(int tinta, int cm) {
  pulsuri = 0;
  while (pulsuri < cm / 4.08) {
    tine(tinta, 150);
    delay(10);
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(ROATA_STANGA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numara, RISING);
  Wire.begin();
  masoaraDeriva();
  ultima = millis();
}

void loop() {
  if (distanta() < 60) {
    rotesteSpre(90);
    mergiCentimetri(90, 115);
    rotesteSpre(0);
  }
  tine(0, 170);
  delay(20);
}
```
