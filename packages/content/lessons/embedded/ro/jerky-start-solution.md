```cpp
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

uint8_t putere = 0;

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  digitalWrite(DIR_STANGA, HIGH);
  digitalWrite(DIR_DREAPTA, HIGH);
}

void loop() {
  analogWrite(VITEZA_STANGA, putere);
  analogWrite(VITEZA_DREAPTA, putere);
  if (putere < 255) putere = putere + 5;
  delay(40);
}
```
