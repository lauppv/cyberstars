```cpp
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6
#define LED 13

void mergi(int stanga, int dreapta) {
  stanga = constrain(stanga, -255, 255);
  dreapta = constrain(dreapta, -255, 255);
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, abs(stanga));
  analogWrite(VITEZA_DREAPTA, abs(dreapta));
}

void opreste() {
  mergi(0, 0);
  delay(400);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  pinMode(LED, OUTPUT);

  mergi(200, 200);       // 0.71 m/s, trei metri
  delay(4250);
  opreste();
  mergi(100, -100);      // 46 de grade pe secunda, 90 de grade
  delay(1957);
  opreste();
  mergi(200, 200);       // doi metri
  delay(2830);
  opreste();

  for (int i = 0; i < 3; i++) {
    digitalWrite(LED, HIGH);
    delay(200);
    digitalWrite(LED, LOW);
    delay(200);
  }
}

void loop() {
}
```
