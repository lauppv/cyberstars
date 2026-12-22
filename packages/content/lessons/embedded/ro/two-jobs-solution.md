```cpp
#define LED 13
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

unsigned long ultimaClipire = 0;
unsigned long ultimaRotire = 0;
bool aprins = false;
bool mergeInainte = true;

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);
  mergi(150, 150);
}

void loop() {
  unsigned long acum = millis();

  if (acum - ultimaClipire >= 250) {
    ultimaClipire = acum;
    aprins = !aprins;
    digitalWrite(LED, aprins);
  }

  if (acum - ultimaRotire >= 2000) {
    ultimaRotire = acum;
    mergeInainte = !mergeInainte;
    if (mergeInainte) {
      mergi(150, 150);
    } else {
      mergi(-150, -150);
    }
  }
}
```
