```cpp
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  digitalWrite(DIR_STANGA, HIGH);
  digitalWrite(DIR_DREAPTA, HIGH);

  int putere = 40 * 255 / 100;
  analogWrite(VITEZA_STANGA, putere);
  analogWrite(VITEZA_DREAPTA, putere);
  delay(3000);
  analogWrite(VITEZA_STANGA, 0);
  analogWrite(VITEZA_DREAPTA, 0);
}

void loop() {
}
```
