```cpp
#define TRIG 9
#define ECHO 10
#define BUTON 12
#define LED 13

enum Stare { ASTEAPTA, MERGE, AJUNS };
Stare stare = ASTEAPTA;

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

void setup() {
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  switch (stare) {
    case ASTEAPTA:
      if (digitalRead(BUTON) == LOW) {
        stare = MERGE;
      }
      break;

    case MERGE:
      mergi(150, 150);
      if (distanta() < 40) {
        stare = AJUNS;
      }
      delay(40);
      break;

    case AJUNS:
      mergi(0, 0);
      digitalWrite(LED, HIGH);
      break;
  }
}
```
