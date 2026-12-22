```cpp
#define ROATA_STANGA 2
#define ROATA_DREAPTA 3
#define BUTON 12

volatile int pulsuri = 0;
volatile bool oprit = false;

void numara() {
  pulsuri++;
}

void mergi(int stanga, int dreapta) {
  if (oprit) {
    stanga = 0;
    dreapta = 0;
  }
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

ISR(PCINT0_vect) {
  if (digitalRead(BUTON) == LOW) {
    oprit = true;
    mergi(0, 0);
  }
}

void misca(int stanga, int dreapta, int cate) {
  pulsuri = 0;
  mergi(stanga, dreapta);
  while (pulsuri < cate && !oprit) {
  }
  mergi(0, 0);
  delay(400);
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(ROATA_STANGA, INPUT);
  pinMode(ROATA_DREAPTA, INPUT);
  pinMode(BUTON, INPUT_PULLUP);

  attachInterrupt(digitalPinToInterrupt(ROATA_STANGA), numara, RISING);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);

  for (int latura = 0; latura < 4; latura++) {
    misca(150, 150, 22);
    misca(100, -100, 16);
  }
}

void loop() {
}
```
