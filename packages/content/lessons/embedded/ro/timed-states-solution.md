```cpp
#define TRIG 9
#define ECHO 10
#define LED 13

enum Stare { MERGE, DA_INAPOI, SE_ROTESTE };
Stare stare = MERGE;
unsigned long dela = 0;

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
  return pulseIn(ECHO, HIGH) / 58;
}

void treci(Stare urmatoarea) {
  stare = urmatoarea;
  dela = millis();
}

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  unsigned long aici = millis() - dela;

  switch (stare) {
    case MERGE:
      mergi(150, 150);
      if (distanta() < 35) treci(DA_INAPOI);
      break;

    case DA_INAPOI:
      mergi(-150, -150);
      digitalWrite(LED, HIGH);
      if (aici >= 1000) {
        digitalWrite(LED, LOW);
        treci(SE_ROTESTE);
      }
      break;

    case SE_ROTESTE:
      mergi(100, -100);
      if (aici >= 1957) treci(MERGE);
      break;
  }
  delay(20);
}
```
