```cpp
#define LUMINA A0
#define LED 13
#define INTUNERIC 300
#define LUMINOS 400
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void mergi(int stanga, int dreapta) {
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, constrain(abs(stanga), 0, 255));
  analogWrite(VITEZA_DREAPTA, constrain(abs(dreapta), 0, 255));
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  int citire = analogRead(LUMINA);
  if (citire < INTUNERIC) {
    mergi(0, 0);
    digitalWrite(LED, HIGH);
  } else if (citire > LUMINOS) {
    digitalWrite(LED, LOW);
    mergi(200, 200);
  }
  delay(100);
}
```
