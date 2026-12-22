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
#define MAX_LITERE 20

char linie[MAX_LITERE + 1];
int lungime = 0;
float tinta = 0;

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

void roteste(int grade) {
  tinta = tinta + grade;
  while (abs(tinta - directia) > 2) {
    actualizeazaDirectia();
    int putere = constrain((tinta - directia) * 3, -120, 120);
    mergi(putere, -putere);
    delay(10);
  }
  mergi(0, 0);
  Serial.println("OK");
}

void mergiCentimetri(int cm) {
  pulsuri = 0;
  while (pulsuri < cm / 4.08 - 1) {
    if (distanta() < 40) {
      mergi(0, 0);
      Serial.println("BLOCKED");
      return;
    }
    actualizeazaDirectia();
    float virare = (tinta - directia) * 5;
    mergi(110 + virare, 110 - virare);
    delay(10);
  }
  mergi(0, 0);
  Serial.println("OK");
}

void asculta() {
  if (strncmp(linie, "DRIVE ", 6) == 0) {
    int cm = atoi(linie + 6);
    if (cm >= 1 && cm <= 300) {
      mergiCentimetri(cm);
      return;
    }
  }
  if (strncmp(linie, "TURN ", 5) == 0) {
    int grade = atoi(linie + 5);
    if (grade != 0 && grade >= -180 && grade <= 180) {
      roteste(grade);
      return;
    }
  }
  Serial.println("ERROR");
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
}

void loop() {
  actualizeazaDirectia();
  if (Serial.available() > 0) {
    char litera = Serial.read();
    if (litera == '\n') {
      linie[lungime] = '\0';
      lungime = 0;
      asculta();
    } else if (lungime < MAX_LITERE) {
      linie[lungime] = litera;
      lungime++;
    }
  }
}
```
