```cpp
#define ROATA_STANGA 2
#define ROATA_DREAPTA 3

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

void misca(int stanga, int dreapta, int cate) {
  pulsuri = 0;
  mergi(stanga, dreapta);
  while (pulsuri < cate) {
  }
  mergi(0, 0);
  delay(500);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(ROATA_STANGA, INPUT);
  pinMode(ROATA_DREAPTA, INPUT);
  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numara, RISING);

  misca(120, 120, 23);     // un metru, apoi putin din inertie
  misca(100, -100, 16);    // un sfert de tura
  misca(120, 120, 23);
  misca(100, -100, 16);
}

void loop() {
}
```
