```cpp
#include <avr/sleep.h>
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
#define SENZOR_LINIE A3
#define MARGINE 512

enum Stare { ASTEAPTA, TRAVERSEAZA, URMEAZA, AJUNS };
Stare stare = ASTEAPTA;
unsigned long privit = 0;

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

bool vedeDrumul() {
  return analogRead(SENZOR_LINIE) > MARGINE;
}

void asteaptaBaza() {
  actualizeazaDirectia();
  if (Serial.read() == 'G') {
    stare = TRAVERSEAZA;
  }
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

void ocoleste() {
  rotesteSpre(90);
  pulsuri = 0;
  while (pulsuri < 28) {
    tine(90, 150);
    delay(10);
  }
  rotesteSpre(0);
}

void traverseaza() {
  if (distanta() < 60) {
    ocoleste();
  }
  tine(0, 170);
  if (vedeDrumul()) {
    rotesteSpre(90);
    stare = URMEAZA;
  }
}

void urmeaza() {
  int eroare = analogRead(SENZOR_LINIE) - MARGINE;
  float virare = eroare * 0.25;
  float putere = 130 - abs(eroare) * 0.25;
  mergi(putere + virare, putere - virare);

  if (millis() - privit >= 100) {
    privit = millis();
    if (distanta() < 50) {
      mergi(0, 0);
      Serial.println("Am ajuns");
      Serial.flush();
      stare = AJUNS;
    }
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
  Serial.begin(9600);
  Wire.begin();
  masoaraDeriva();
  ultima = millis();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
}

void loop() {
  switch (stare) {
    case ASTEAPTA:
      asteaptaBaza();
      break;
    case TRAVERSEAZA:
      traverseaza();
      break;
    case URMEAZA:
      urmeaza();
      break;
    case AJUNS:
      sleep_mode();
      break;
  }
}
```
