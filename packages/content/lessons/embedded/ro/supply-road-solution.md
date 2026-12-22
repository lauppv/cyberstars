```cpp
#define SENZOR_LINIE A3
#define LUMINA A0
#define LED 13
#define MARGINE 512
#define INTUNERIC 307    // 30 la suta
#define LUMINOS 409      // 40 la suta

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void urmeazaLinia() {
  int eroare = analogRead(SENZOR_LINIE) - MARGINE;
  float virare = eroare * 0.25;
  float putere = 140 - abs(eroare) * 0.2;
  mergi(putere + virare, putere - virare);
}

void verificaLumina() {
  int lumina = analogRead(LUMINA);
  if (lumina < INTUNERIC) {
    digitalWrite(LED, HIGH);
  }
  if (lumina > LUMINOS) {
    digitalWrite(LED, LOW);
  }
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(LED, OUTPUT);
}

void loop() {
  urmeazaLinia();
  verificaLumina();
}
```
