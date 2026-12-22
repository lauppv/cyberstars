```cpp
#define BUTON 12

enum Stare { ASTEAPTA, MERGE, GATA };
Stare stare = ASTEAPTA;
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
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  unsigned long aici = millis() - dela;

  switch (stare) {
    case ASTEAPTA:
      if (digitalRead(BUTON) == LOW) {
        Serial.println("Pornit de mana");
        treci(MERGE);
      } else if (aici >= 5000) {
        Serial.println("Pornit singur");
        treci(MERGE);
      }
      break;

    case MERGE:
      mergi(255, 255);
      if (aici >= 2000) treci(GATA);
      break;

    case GATA:
      mergi(0, 0);
      break;
  }
}
```
