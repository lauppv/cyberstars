```cpp
#define LUMINA A0
#define LED 13
#define APRINDE_SUB 300
#define STINGE_PESTE 400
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

bool aprins = false;

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  int citire = analogRead(LUMINA);
  if (aprins && citire > STINGE_PESTE) {
    aprins = false;
  } else if (!aprins && citire < APRINDE_SUB) {
    aprins = true;
  }
  digitalWrite(LED, aprins);
  if (aprins) {
    mergi(0, 0);
  } else {
    mergi(200, 200);
  }
  delay(100);
}
```
