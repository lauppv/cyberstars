```cpp
#define LED 13
#define ROATA_STANGA 2
#define TRIG 9
#define ECHO 10
#define LATURA 24     // pulsuri pentru un metru
#define COLT 16       // pulsuri pentru un sfert de tura

enum Stare { DREPT, ROTIRE, ODIHNA };
Stare stare = DREPT;
Stare urmatoarea = ROTIRE;

volatile int pulsuri = 0;
unsigned long clipit = 0;
unsigned long odihnit = 0;
bool lampa = false;

void numara() {
  pulsuri++;
}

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
    return 400;
  }
  return timp / 58;
}

void treci(Stare stareNoua) {
  stare = stareNoua;
  pulsuri = 0;
}

void odihna(Stare dupa) {
  mergi(0, 0);
  odihnit = millis();
  urmatoarea = dupa;
  treci(ODIHNA);
}

void mergiDrept() {
  if (distanta() < 40) {
    mergi(0, 0);
    return;
  }
  mergi(100, 100);
  if (pulsuri >= LATURA) {
    odihna(ROTIRE);
  }
}

void rotesteLaColt() {
  mergi(100, -100);
  if (pulsuri >= COLT) {
    odihna(DREPT);
  }
}

void asteaptaPutin() {
  if (millis() - odihnit >= 400) {
    treci(urmatoarea);
  }
}

void clipesteLampa() {
  if (millis() - clipit >= 500) {
    clipit = clipit + 500;
    lampa = !lampa;
    digitalWrite(LED, lampa);
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LED, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(ROATA_STANGA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numara, RISING);
}

void loop() {
  clipesteLampa();
  switch (stare) {
    case DREPT:
      mergiDrept();
      break;
    case ROTIRE:
      rotesteLaColt();
      break;
    case ODIHNA:
      asteaptaPutin();
      break;
  }
}
```
