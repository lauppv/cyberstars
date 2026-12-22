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
  digitalWrite(VITEZA_STANGA, HIGH);
  digitalWrite(VITEZA_DREAPTA, HIGH);
  delay(2000);
  digitalWrite(VITEZA_STANGA, LOW);
  digitalWrite(VITEZA_DREAPTA, LOW);
}

void loop() {
}
```
