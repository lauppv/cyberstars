```cpp
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void putere(int valoare) {
  analogWrite(VITEZA_STANGA, valoare);
  analogWrite(VITEZA_DREAPTA, valoare);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  digitalWrite(DIR_STANGA, HIGH);
  digitalWrite(DIR_DREAPTA, HIGH);

  for (int p = 0; p <= 255; p = p + 5) {
    putere(p);
    delay(39);
  }
  delay(1000);
  for (int p = 255; p >= 0; p = p - 5) {
    putere(p);
    delay(39);
  }
}

void loop() {
}
```
