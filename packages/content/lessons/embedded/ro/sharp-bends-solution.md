```cpp
#define SENZOR_LINIE A3
#define MARGINE 512
#define PUTERE_MAXIMA 150
#define TARIE 0.2
#define FRANA 0.3

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
}

void loop() {
  int eroare = analogRead(SENZOR_LINIE) - MARGINE;
  float virare = eroare * TARIE;
  float putere = PUTERE_MAXIMA - abs(eroare) * FRANA;
  mergi(putere + virare, putere - virare);
}
```
