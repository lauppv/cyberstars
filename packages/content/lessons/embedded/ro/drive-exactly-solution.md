```cpp
#define ROATA_STANGA 2
#define ROATA_DREAPTA 3
#define CM_PE_PULS 4.08

volatile int pulsuri = 0;

void numara() {
  pulsuri++;
}

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void mergiCentimetri(int cm) {
  int tinta = cm / CM_PE_PULS;
  pulsuri = 0;
  mergi(180, 180);
  while (pulsuri < tinta - 8) {
  }
  mergi(70, 70);
  while (pulsuri < tinta) {
  }
  mergi(0, 0);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(ROATA_STANGA, INPUT);
  pinMode(ROATA_DREAPTA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numara, RISING);

  mergiCentimetri(198);
}

void loop() {
}
```
