```cpp
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void mergi(int stanga, int dreapta) {
  stanga = constrain(stanga, -255, 255);
  dreapta = constrain(dreapta, -255, 255);
  digitalWrite(DIR_STANGA, stanga > 0);
  digitalWrite(DIR_DREAPTA, dreapta > 0);
  analogWrite(VITEZA_STANGA, abs(stanga));
  analogWrite(VITEZA_DREAPTA, abs(dreapta));
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);

  mergi(200, 200);
  delay(2000);
  mergi(0, 0);
  delay(300);

  mergi(100, -100);
  delay(1957);
  mergi(0, 0);
  delay(300);

  mergi(200, 200);
  delay(2000);
  mergi(0, 0);
}

void loop() {
}
```
