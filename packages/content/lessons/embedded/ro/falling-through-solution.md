```cpp
enum Stare { INAINTE, ROTIRE, INAINTE_IAR, GATA };
Stare stare = INAINTE;
unsigned long dela = 0;

void mergi(int stanga, int dreapta) {
  digitalWrite(4, stanga > 0);
  digitalWrite(7, dreapta > 0);
  analogWrite(5, constrain(abs(stanga), 0, 255));
  analogWrite(6, constrain(abs(dreapta), 0, 255));
}

void treci(Stare urmatoarea) {
  stare = urmatoarea;
  dela = millis();
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
}

void loop() {
  unsigned long aici = millis() - dela;

  switch (stare) {
    case INAINTE:
      mergi(150, 150);
      if (aici >= 2000) treci(ROTIRE);
      break;

    case ROTIRE:
      mergi(100, -100);
      if (aici >= 1957) treci(INAINTE_IAR);
      break;

    case INAINTE_IAR:
      mergi(150, 150);
      if (aici >= 2000) treci(GATA);
      break;

    case GATA:
      mergi(0, 0);
      break;
  }
}
```
