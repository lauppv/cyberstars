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
  digitalWrite(DIR_DREAPTA, LOW);
  putere(100);
  delay(1957);
  putere(0);
  delay(300);

  digitalWrite(DIR_DREAPTA, HIGH);
  putere(100);
  delay(2830);
  putere(0);
}

void loop() {
}
```
